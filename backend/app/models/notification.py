from pydantic import BaseModel
from datetime import datetime

class Notification(BaseModel):
    id:str
    description:str
    time:datetime
    type:str
    is_read:bool