from app.schemas.analysis import AnalysisResponse


class MockAIService:

    def analyze(self, text: str):

        text = text.lower()

        if any(word in text for word in ["charged", "billing"]):
            return AnalysisResponse(
                summary="Customer reports a billing issue.",
                category="billing",
                priority="high",
                suggestedReply="We are reviewing the billing issue and will update you shortly.",
                confidence=0.92
            )

        if any(word in text for word in ["refund"]):
            return AnalysisResponse(
                summary="Customer is requesting a refund.",
                category="billing",
                priority="high",
                suggestedReply="We are reviewing your refund request and will get back to you soon.",
                confidence=0.93
            )

        if any(word in text for word in ["password", "login", "account"]):
            return AnalysisResponse(
                summary="Customer is unable to access their account.",
                category="account",
                priority="medium",
                suggestedReply="Please follow the account recovery instructions.",
                confidence=0.88
            )

        if any(word in text for word in ["terrible", "unacceptable", "angry"]):
            return AnalysisResponse(
                summary="Customer has raised a complaint about the service.",
                category="complaint",
                priority="high",
                suggestedReply="We apologize for the experience and are investigating the issue.",
                confidence=0.89
            )

        if any(word in text for word in ["feature", "would be great"]):
            return AnalysisResponse(
                summary="Customer submitted a feature request.",
                category="general",
                priority="low",
                suggestedReply="Thank you for the suggestion. We will share it with our product team.",
                confidence=0.84
            )

        if any(word in text for word in ["crash", "bug", "error"]):
            return AnalysisResponse(
                summary="Customer reported a technical issue.",
                category="technical",
                priority="high",
                suggestedReply="Our engineering team is investigating the problem.",
                confidence=0.95
            )

        if any(word in text for word in ["accessed my account", "secure my account", "hack"]):
            return AnalysisResponse(
                summary="Customer reported a possible security concern.",
                category="security",
                priority="urgent",
                suggestedReply="Our security team has been notified and is reviewing the issue.",
                confidence=0.97
            )

        return AnalysisResponse(
            summary="Customer submitted a general inquiry.",
            category="general",
            priority="low",
            suggestedReply="Thank you for contacting support.",
            confidence=0.75
        )