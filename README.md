# Support Triage Dashboard

A full-stack application for reviewing customer support messages, analyzing them with AI, and tracking review status.

## Features

### Backend (FastAPI)

* View all customer messages
* View message details
* Analyze messages using AI
* Mark messages as reviewed
* Supports both Mock AI and OpenAI modes
* JSON-based persistence
* Dockerized deployment

### Frontend (React + TypeScript)

* Message list view
* Message detail panel
* AI analysis display
* Review workflow
* Status filtering
* Search by customer name or email
* Loading and error handling

---

## Tech Stack

### Backend

* Python 3.12
* FastAPI
* Pydantic
* OpenAI SDK
* Uvicorn

### Frontend

* React
* TypeScript
* Vite
* Axios

### DevOps

* Docker
* Docker Compose

---

## Project Structure

```text
candidate-test/

├── backend/
│   ├── app/
│   │   ├── routers/
│   │   ├── services/
│   │   ├── schemas/
│   │   └── data/
│   ├── Dockerfile
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   └── types/
│   ├── Dockerfile
│   └── package.json
│
├── docker-compose.yml
├── README.md
└── APPROACH.md
```

---

## Running Locally

### Backend

```bash
cd backend

python -m venv venv

# Windows
venv\Scripts\activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

Backend runs on:

```text
http://localhost:8000
```

Swagger documentation:

```text
http://localhost:8000/docs
```

### Frontend

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

## Environment Variables

Environment variables are optional.

By default, Docker Compose runs the application in **Mock AI mode**, so no API key is required.

### Optional OpenAI Configuration

To use OpenAI instead of Mock AI, create:

```text
backend/.env
```

Example:

```env
AI_MODE=openai
OPENAI_API_KEY=your_api_key_here
```

Then restart the application.

---

## Running with Docker

Build and run all services:

```bash
docker compose up --build
```

> **Note:** Docker Compose runs in Mock AI mode by default and does not require an OpenAI API key.
>
> To enable OpenAI mode, create a `backend/.env` file with your API key and restart the containers.

Frontend:

```text
http://localhost:5173
```

Backend:

```text
http://localhost:8000
```

API Documentation:

```text
http://localhost:8000/docs
```

---

## API Endpoints

### Get All Messages

```http
GET /messages
```

### Get Message By ID

```http
GET /messages/{message_id}
```

### Analyze Message

```http
POST /messages/{message_id}/analyze
```

### Mark Message Reviewed

```http
POST /messages/{message_id}/review
```

---

## AI Modes

### Mock Mode

Uses rule-based classification for development and testing.

```env
AI_MODE=mock
```

### OpenAI Mode

Uses OpenAI to generate:

* Summary
* Category
* Priority
* Suggested Reply
* Confidence Score

```env
AI_MODE=openai
```

---

## Security Considerations

* OpenAI API keys are loaded from environment variables.
* Customer messages are treated as untrusted input.
* Prompt injection mitigation is implemented in the OpenAI prompt.
* Sensitive configuration is excluded from source control.

---

## Future Improvements

* Database persistence
* Authentication and authorization
* Pagination
* Category and priority filters
* Audit history
* AI result caching
* Unit and integration tests

```
```
