from passlib.context import CryptContext
from jose import jwt,JWTError
from fastapi import Depends,HTTPException
from datetime import datetime,timedelta
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
import os
SECRET_KEY = os.environ["SECRET_KEY"]
ALGORITHM = os.environ["ALGORITHM"]

context = CryptContext(schemes=["bcrypt"], deprecated="auto")
bearer_scheme=HTTPBearer()

def hash_password(password:str):
    return context.hash(password)
def verify_password(plain,hashed):
    return context.verify(plain,hashed)



def create_token(data:dict,expires_minuets:int = 60):
    to_encode=data.copy()
    expire = datetime.utcnow()+ timedelta(minutes=expires_minuets)
    to_encode.update({"exp":expire})
    print("CREATE TOKEN SECRET:", SECRET_KEY)
    return jwt.encode(to_encode,SECRET_KEY,algorithm=ALGORITHM)

async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(bearer_scheme)
):
    token = credentials.credentials
    print("VERIFY SECRET:", SECRET_KEY)
    try:
        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )

        id = payload.get("sub")

        if id is None:
            raise HTTPException(
                status_code=401,
                detail="Invalid token"
            )

        return id

    except JWTError:
        raise HTTPException(
            status_code=401,
            detail="Invalid token"
        )