from pydantic import BaseModel
from typing import List, Optional
from datetime import date, datetime

class UserBase(BaseModel):
    username: str

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    created_at: datetime
    class Config:
        orm_mode = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None

class CategoryBase(BaseModel):
    name: str

class CategoryCreate(CategoryBase):
    pass

class Category(CategoryBase):
    id: int
    class Config:
        orm_mode = True

class MenuItemBase(BaseModel):
    name: str
    description: Optional[str] = None
    price: float
    is_active: bool = True
    category_id: int

class MenuItemCreate(MenuItemBase):
    pass

class MenuItem(MenuItemBase):
    id: int
    image_url: Optional[str] = None
    offers: List["Offer"] = []
    class Config:
        orm_mode = True

class OfferBase(BaseModel):
    name: str
    discount_type: str
    discount_value: float
    start_date: date
    end_date: date
    is_active: bool = True

class OfferCreate(OfferBase):
    item_ids: List[int] = []

class Offer(OfferBase):
    id: int
    class Config:
        orm_mode = True
