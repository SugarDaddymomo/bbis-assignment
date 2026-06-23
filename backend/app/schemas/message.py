from pydantic import BaseModel
from typing import Optional


class Message(BaseModel):
    id: str
    customerName: str
    email: str
    text: str
    status: str
    createdAt: str

    category: Optional[str] = None
    priority: Optional[str] = None
    reviewed: bool = False