from pydantic import BaseModel
from uuid import UUID
from datetime import datetime
class CreateReview(BaseModel):

    description:str
    rate:float


class GetReview(BaseModel):
    id:UUID
    description:str
    rate:float
    