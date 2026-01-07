from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form
from sqlalchemy.orm import Session, joinedload
from typing import List, Optional
from ..db import database
from ..models import models
from ..schemas import schemas
from ..core.auth import get_current_user
import shutil
import os
import uuid

router = APIRouter(prefix="/menu", tags=["menu"])

IMAGES_DIR = "static/images"
os.makedirs(IMAGES_DIR, exist_ok=True)

# Categories
@router.post("/categories", response_model=schemas.Category)
def create_category(category: schemas.CategoryCreate, db: Session = Depends(database.get_db), current_user: models.User = Depends(get_current_user)):
    db_category = models.Category(name=category.name)
    db.add(db_category)
    db.commit()
    db.refresh(db_category)
    return db_category

@router.get("/categories", response_model=List[schemas.Category])
def read_categories(db: Session = Depends(database.get_db)):
    return db.query(models.Category).all()

@router.delete("/categories/{category_id}")
def delete_category(category_id: int, db: Session = Depends(database.get_db), current_user: models.User = Depends(get_current_user)):
    db_category = db.query(models.Category).filter(models.Category.id == category_id).first()
    if not db_category:
        raise HTTPException(status_code=404, detail="Category not found")
    db.delete(db_category)
    db.commit()
    return {"message": "Category deleted"}

# Menu Items
@router.post("/items", response_model=schemas.MenuItem)
def create_item(
    name: str = Form(...),
    description: Optional[str] = Form(None),
    price: float = Form(...),
    category_id: int = Form(...),
    is_active: bool = Form(True),
    image: Optional[UploadFile] = File(None),
    db: Session = Depends(database.get_db),
    current_user: models.User = Depends(get_current_user)
):
    image_url = None
    if image:
        file_extension = image.filename.split(".")[-1]
        file_name = f"{uuid.uuid4()}.{file_extension}"
        file_path = f"{IMAGES_DIR}/{file_name}"
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(image.file, buffer)
        image_url = f"/static/images/{file_name}"

    db_item = models.MenuItem(
        name=name,
        description=description,
        price=price,
        category_id=category_id,
        is_active=is_active,
        image_url=image_url
    )
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item

@router.get("/items", response_model=List[schemas.MenuItem])
def read_items(category_id: Optional[int] = None, db: Session = Depends(database.get_db)):
    query = db.query(models.MenuItem).options(joinedload(models.MenuItem.offers))
    if category_id:
        query = query.filter(models.MenuItem.category_id == category_id)
    return query.all()

@router.put("/items/{item_id}", response_model=schemas.MenuItem)
def update_item(item_id: int, item: schemas.MenuItemCreate, db: Session = Depends(database.get_db), current_user: models.User = Depends(get_current_user)):
    db_item = db.query(models.MenuItem).filter(models.MenuItem.id == item_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Item not found")
    
    # Update fields
    db_item.name = item.name
    db_item.description = item.description
    db_item.price = item.price
    db_item.category_id = item.category_id
    db_item.is_active = item.is_active
    
    db.commit()
    db.refresh(db_item)
    return db_item

@router.delete("/items/{item_id}")
def delete_item(item_id: int, db: Session = Depends(database.get_db), current_user: models.User = Depends(get_current_user)):
    db_item = db.query(models.MenuItem).filter(models.MenuItem.id == item_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Item not found")
    db.delete(db_item)
    db.commit()
    return {"message": "Item deleted"}
