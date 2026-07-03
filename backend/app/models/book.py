
from pydantic import BaseModel
from uuid import UUID
class CreateBook(BaseModel):

    name:str
    author:str
    year_released:str
    average_rating:float
    page_count:str
    photo:str
    genre:str
    description:str

class ReadBook(BaseModel):

    name:str
    author:str
    year_released:str
    average_rating:float
    page_count:str
    photo:str
    genre:str
    description:str
class GetBook(BaseModel):
    id:UUID
    name:str
    author:str
    year_released:str
    average_rating:float
    page_count:str
    photo:str
    genre:str
    description:str