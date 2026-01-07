from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ..db import database
from ..models import models
from ..schemas import schemas
from ..core.auth import get_current_user

router = APIRouter(prefix="/offers", tags=["offers"])

@router.post("/", response_model=schemas.Offer)
def create_offer(offer: schemas.OfferCreate, db: Session = Depends(database.get_db), current_user: models.User = Depends(get_current_user)):
    db_offer = models.Offer(
        name=offer.name,
        discount_type=offer.discount_type,
        discount_value=offer.discount_value,
        start_date=offer.start_date,
        end_date=offer.end_date,
        is_active=offer.is_active
    )
    if offer.item_ids:
        items = db.query(models.MenuItem).filter(models.MenuItem.id.in_(offer.item_ids)).all()
        db_offer.menu_items = items
    
    db.add(db_offer)
    db.commit()
    db.refresh(db_offer)
    return db_offer

@router.get("/", response_model=List[schemas.Offer])
def read_offers(db: Session = Depends(database.get_db)):
    return db.query(models.Offer).all()

@router.delete("/{offer_id}")
def delete_offer(offer_id: int, db: Session = Depends(database.get_db), current_user: models.User = Depends(get_current_user)):
    db_offer = db.query(models.Offer).filter(models.Offer.id == offer_id).first()
    if not db_offer:
        raise HTTPException(status_code=404, detail="Offer not found")
    db.delete(db_offer)
    db.commit()
    return {"message": "Offer deleted"}
