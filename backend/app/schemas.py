from pydantic import BaseModel, EmailStr, Field, ConfigDict
from typing import Optional, Literal

Role = Literal["Tenant", "Landlord"]

class RegisterIn(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    role: Role

class LoginIn(BaseModel):
    email: EmailStr
    password: str

class PropertyIn(BaseModel):
    title: str = Field(min_length=4, max_length=120)
    description: str = Field(min_length=10, max_length=3000)
    city: str
    area: str
    price: int = Field(gt=0)
    bedrooms: int = Field(ge=0, le=20)
    tags: list[str] = []

class RentalRequestIn(BaseModel):
    property_id: str
    message: str = Field(default="", max_length=1000)

class DecisionIn(BaseModel):
    status: Literal["Accepted", "Rejected"]

class DescribeIn(BaseModel):
    keywords: list[str]
    city: str
    area: str
    price: int
    bedrooms: int

class UserOut(BaseModel):
    id: str
    name: str
    email: EmailStr
    role: Role

class PropertyOut(BaseModel):
    id: str
    title: str
    description: str
    city: str
    area: str
    price: int
    bedrooms: int
    tags: list[str]
    owner_id: str
    is_available: bool
