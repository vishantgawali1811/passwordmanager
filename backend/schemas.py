from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime

class PasswordBase(BaseModel):
    website: str = Field(..., min_length=1, max_length=255)
    username: str = Field(..., min_length=1, max_length=255)
    password: str = Field(..., min_length=1)
    notes: Optional[str] = None

class PasswordCreate(PasswordBase):
    pass

class PasswordUpdate(BaseModel):
    website: Optional[str] = Field(None, min_length=1, max_length=255)
    username: Optional[str] = Field(None, min_length=1, max_length=255)
    password: Optional[str] = Field(None, min_length=1)
    notes: Optional[str] = None

class PasswordResponse(PasswordBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

class PasswordListResponse(BaseModel):
    id: int
    website: str
    username: str
    notes: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True
