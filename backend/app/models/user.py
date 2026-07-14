from pydantic import BaseModel,EmailStr,Field
from fastapi import FastAPI

from datetime import datetime,date
from app.models.role import Role
from uuid import UUID
class UserCreate(BaseModel):
    first_name:str 
    last_name:str
    username:str = Field(min_length=3, max_length=20)
    gmail:EmailStr
    birth_date:date
    role:Role
    password:str = Field(min_length=6)
    password2:str
    photo:str
    bio:str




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
class PasswordD(BaseModel):
    password:str