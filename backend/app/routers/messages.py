from fastapi import APIRouter, HTTPException
from app.services.message_service import (
    get_all_messages,
    get_message_by_id
)
from fastapi import HTTPException
from app.services.ai_factory import get_ai_service
from app.services.message_service import mark_as_reviewed

router = APIRouter(
    prefix="/messages",
    tags=["Messages"]
)


@router.get("")
def get_messages():
    return get_all_messages()


@router.get("/{message_id}")
def get_message(message_id: str):
    message = get_message_by_id(message_id)
    if not message:
        raise HTTPException(
            status_code=404,
            detail="Message not found"
        )
    return message

@router.post("/{message_id}/analyze")
def analyze_message(message_id: str):
    message = get_message_by_id(message_id)
    if not message:
        raise HTTPException(
            status_code=404,
            detail="Message not found"
        )
    ai_service = get_ai_service()
    result = ai_service.analyze(message["text"])
    return result

@router.post("/{message_id}/review")
def review_message(message_id: str):
    updated_message = mark_as_reviewed(message_id)
    if not updated_message:
        raise HTTPException(
            status_code=404,
            detail="Message not found"
        )
    return {
        "message": "Marked as reviewed",
        "data": updated_message
    }