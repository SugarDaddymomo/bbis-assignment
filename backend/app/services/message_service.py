import json
from pathlib import Path


DATA_FILE = Path(__file__).parent.parent / "data" / "messages.json"


def get_all_messages():
    with open(DATA_FILE, "r") as file:
        return json.load(file)


def get_message_by_id(message_id: str):
    messages = get_all_messages()

    for message in messages:
        if message["id"] == message_id:
            return message

    return None

def mark_as_reviewed(message_id: str):
    messages = get_all_messages()

    for message in messages:
        if message["id"] == message_id:
            message["reviewed"] = True
            message["status"] = "reviewed"

            with open(DATA_FILE, "w") as file:
                json.dump(messages, file, indent=2)

            return message

    return None