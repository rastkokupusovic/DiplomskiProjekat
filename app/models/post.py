from pydantic import BaseModel
from datetime import datetime
class Post(BaseModel):
    id:int
    text_post:str
    photo:str | None = None
    time_of_posting:datetime

class CreatePost(BaseModel):
    text_post:str
    photo:str | None = None
   
