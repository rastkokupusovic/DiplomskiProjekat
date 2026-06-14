from passlib.context import CryptContext
from jose import jwt,JWTError
from fastapi import Depends,HTTPException
from datetime import datetime,timedelta
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
import os
SECRET_KEY = os.getenv("SECRET_KEY")
ALGORITHM = os.getenv("ALGORITHM")

context = CryptContext(schemes=["bcrypt"], deprecated="auto")
bearer_scheme=HTTPBearer()

def hash_password(password:str):
    return context.hash(password)
def verify_password(plain,hashed):
    return context.verify(plain,hashed)



