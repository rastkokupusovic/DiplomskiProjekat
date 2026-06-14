
from pydantic import BaseModel

class Book(BaseModel):
    id:str
    name:str
    author:str
    year_relaesed:str
    average_rating:int
    page_count:str
    photo:str
    genre:str