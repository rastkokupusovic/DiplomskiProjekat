from pydantic import BaseModel
from datetime import datetime

class Notification(BaseModel):
    id:str
    createad_at:datetime
    type:str
    is_read:bool