import os

from app.services.mock_ai import MockAIService
from app.services.openai_ai import OpenAIService


def get_ai_service():
    mode = os.getenv("AI_MODE", "mock").lower()

    if mode == "openai":
        return OpenAIService()

    return MockAIService()