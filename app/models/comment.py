from pydantic import BaseModel
from datetime import datetime
class Comment(BaseModel):
    id:int
    text_com:str
    time_of_posting:datetime
    photo:str

class CreateComment(BaseModel):
    text_com:str
    photo:str | None = None