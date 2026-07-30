from pydantic import BaseModel
from uuid import UUID
from datetime import datetime
class CreateReview(BaseModel):

    description:str
    rate:float
    time_of_posting:datetime
    edited_at:datetime | None = None


class GetReview(BaseModel):
    id:UUID
    description:str
    time_of_posting:datetime
    edited_at:datetime | None = None
    rate:float
    