from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from database import get_db
from models import Password
from schemas import PasswordCreate, PasswordUpdate, PasswordResponse, PasswordListResponse
from utils.encryption import encrypt_password, decrypt_password

router = APIRouter()

@router.post("/passwords", response_model=PasswordResponse, status_code=status.HTTP_201_CREATED)
async def create_password(password_data: PasswordCreate, db: Session = Depends(get_db)):
    """Create a new password entry"""
    try:
        # Encrypt the password before storing
        encrypted_pass = encrypt_password(password_data.password)
        
        db_password = Password(
            website=password_data.website,
            username=password_data.username,
            password=encrypted_pass,
            notes=password_data.notes
        )
        
        db.add(db_password)
        db.commit()
        db.refresh(db_password)
        
        # Decrypt password for response
        response = PasswordResponse(
            id=db_password.id,
            website=db_password.website,
            username=db_password.username,
            password=decrypt_password(db_password.password),
            notes=db_password.notes,
            created_at=db_password.created_at,
            updated_at=db_password.updated_at
        )
        
        return response
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Error creating password: {str(e)}")

@router.get("/passwords", response_model=List[PasswordListResponse])
async def get_all_passwords(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """Get all password entries (without decrypted passwords for security)"""
    passwords = db.query(Password).offset(skip).limit(limit).all()
    return passwords

@router.get("/passwords/{password_id}", response_model=PasswordResponse)
async def get_password(password_id: int, db: Session = Depends(get_db)):
    """Get a specific password entry with decrypted password"""
    db_password = db.query(Password).filter(Password.id == password_id).first()
    
    if not db_password:
        raise HTTPException(status_code=404, detail="Password not found")
    
    # Decrypt password for response
    response = PasswordResponse(
        id=db_password.id,
        website=db_password.website,
        username=db_password.username,
        password=decrypt_password(db_password.password),
        notes=db_password.notes,
        created_at=db_password.created_at,
        updated_at=db_password.updated_at
    )
    
    return response

@router.put("/passwords/{password_id}", response_model=PasswordResponse)
async def update_password(password_id: int, password_data: PasswordUpdate, db: Session = Depends(get_db)):
    """Update a password entry"""
    db_password = db.query(Password).filter(Password.id == password_id).first()
    
    if not db_password:
        raise HTTPException(status_code=404, detail="Password not found")
    
    # Update fields if provided
    if password_data.website is not None:
        db_password.website = password_data.website
    if password_data.username is not None:
        db_password.username = password_data.username
    if password_data.password is not None:
        db_password.password = encrypt_password(password_data.password)
    if password_data.notes is not None:
        db_password.notes = password_data.notes
    
    db.commit()
    db.refresh(db_password)
    
    # Decrypt password for response
    response = PasswordResponse(
        id=db_password.id,
        website=db_password.website,
        username=db_password.username,
        password=decrypt_password(db_password.password),
        notes=db_password.notes,
        created_at=db_password.created_at,
        updated_at=db_password.updated_at
    )
    
    return response

@router.delete("/passwords/{password_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_password(password_id: int, db: Session = Depends(get_db)):
    """Delete a password entry"""
    db_password = db.query(Password).filter(Password.id == password_id).first()
    
    if not db_password:
        raise HTTPException(status_code=404, detail="Password not found")
    
    db.delete(db_password)
    db.commit()
    
    return None

@router.get("/passwords/search/{query}")
async def search_passwords(query: str, db: Session = Depends(get_db)):
    """Search passwords by website or username"""
    passwords = db.query(Password).filter(
        (Password.website.ilike(f"%{query}%")) | 
        (Password.username.ilike(f"%{query}%"))
    ).all()
    
    return [PasswordListResponse(
        id=p.id,
        website=p.website,
        username=p.username,
        notes=p.notes,
        created_at=p.created_at
    ) for p in passwords]
