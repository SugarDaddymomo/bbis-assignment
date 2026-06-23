from abc import ABC, abstractmethod


class AIService(ABC):

    @abstractmethod
    def analyze(self, text: str):
        pass