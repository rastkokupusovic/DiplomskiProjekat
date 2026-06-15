from enum import Enum

class BookStatus(str,Enum):
    PLANNING_TO_READ="planning_to_read",
    READING="reading",
    DONE="done"