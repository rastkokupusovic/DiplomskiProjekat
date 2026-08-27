from uuid import UUID
from datetime import datetime

from enum import Enum

class Type(str,Enum):
    SPAM='SPAM',
    HARASSMENT='HARASSMENT'
    HATE_SPEECH='HATE SPEECH'
    MISINFORMATION='MISINFORMATION',
    OTHER='OTHER'
class Report:

    post_id:UUID
    reason:str
    type:Type
    time_of_report:datetime
   
    