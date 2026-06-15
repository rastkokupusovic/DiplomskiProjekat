from pydantic import BaseModel
from fastapi import FastAPI

from datetime import datetime,date
from app.models.role import Role
from uuid import UUID
class UserCreate(BaseModel):
    id:UUID
    first_name:str
    last_name:str
    username:str
    gmail:str
    birth_date:date
    role:Role
    password:str
    photo:str
    bio:str
    is_active:bool


class UserDetails(BaseModel):
    first_name:str
    last_name:str
    username:str
    gmail:str
    birth_date:date
    role:Role
    password:str
    photo:str
    bio:str
    joining_date:datetime
class EditDetails(BaseModel):
    first_name:str
    last_name:str
    username:str
    gmail:str
    birth_date:date
    photo:str
    bio:str
class UserProfile(BaseModel):
    name:str
    last_name:str
    username:str
    gmail:str
    birth_date:date
    uloga:Role
    password:str
    bio:str
    joining_date:datetime

class UserLogin(BaseModel):
    username:str
    password:str

class Following(BaseModel):
    username:str
    