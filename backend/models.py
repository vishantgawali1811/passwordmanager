from sqlalchemy import Column, Integer, String, Text, DateTime
from sqlalchemy.sql import func
from database import Base

class Password(Base):
    __tablename__ = "passwords"

    id = Column(Integer, primary_key=True, index=True)
    website = Column(String(255), nullable=False, index=True)
    username = Column(String(255), nullable=False)
    password = Column(Text, nullable=False)  # Will be encrypted
    notes = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    def __repr__(self):
        return f"<Password(website='{self.website}', username='{self.username}')>"
