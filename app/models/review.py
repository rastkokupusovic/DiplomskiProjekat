from pydantic import BaseModel

class Review(BaseModel):
    id:int
    description:str
    rate:int
    