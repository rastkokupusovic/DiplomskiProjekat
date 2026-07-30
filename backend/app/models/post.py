from pydantic import BaseModel
from datetime import datetime
class Post(BaseModel):
    id:int
    text_post:str
    photo:str | None = None
    time_of_posting:datetime
    edited_at :bool | None

class CreatePost(BaseModel):
    text_post:str
    photo:str | None = None
   
