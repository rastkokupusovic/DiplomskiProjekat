from pydantic import BaseModel
from datetime import datetime
class Comment(BaseModel):
    id:int
    text_com:str
    time_of_posting:datetime

    