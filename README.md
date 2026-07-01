# Task Manager — Backend Developer Intern Assignment

A scalable REST API with JWT authentication and role-based access control (FastAPI + MySQL), plus a
basic React + Tailwind frontend to register, log in, and manage tasks (CRUD) through the API.

## Tech Stack

- **Backend:** FastAPI, SQLAlchemy, MySQL (via PyMySQL), JWT (python-jose), bcrypt (passlib)
- **Frontend:** React (Vite), Tailwind CSS, Axios, React Router
- **Database:** MySQL

## Project Structure

```
.
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   ├── deps.py          # auth dependencies (get_current_user, require_admin)
│   │   │   └── v1/
│   │   │       ├── auth.py      # /api/v1/auth/register, /login
│   │   │       ├── users.py     # /api/v1/users/me, /api/v1/users (admin)
│   │   │       └── tasks.py     # /api/v1/tasks CRUD
│   │   ├── core/
│   │   │   ├── config.py        # env-based settings
│   │   │   └── security.py      # hashing + JWT helpers
│   │   ├── db/database.py       # SQLAlchemy engine/session
│   │   ├── models/models.py     # User, Task ORM models
│   │   ├── schemas/             # Pydantic request/response schemas
│   │   └── main.py              # FastAPI app, CORS, error handlers
│   ├── requirements.txt
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── api/                 # axios client + error helper
    │   ├── context/AuthContext.jsx
    │   ├── components/          # ProtectedRoute, TaskForm, TaskCard, Alert
    │   └── pages/                # Login, Register, Dashboard
    └── .env.example
```

## 1. Database Setup

Create a MySQL database:

```sql
CREATE DATABASE taskdb;
```

Tables (`users`, `tasks`) are created automatically on backend startup via SQLAlchemy
(`Base.metadata.create_all`) — no manual migration needed for this assignment.

### Schema

**users**
| column | type | notes |
|---|---|---|
| id | INT PK | auto increment |
| name | VARCHAR(100) | |
| email | VARCHAR(150) | unique |
| password_hash | VARCHAR(255) | bcrypt hash |
| role | ENUM('user','admin') | default `user` |
| created_at | DATETIME | |

**tasks**
| column | type | notes |
|---|---|---|
| id | INT PK | auto increment |
| title | VARCHAR(200) | |
| description | TEXT | nullable |
| status | ENUM('pending','in_progress','completed') | default `pending` |
| owner_id | INT FK → users.id | |
| created_at | DATETIME | |
| updated_at | DATETIME | |

## 2. Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt

cp .env.example .env
# edit .env with your MySQL credentials and a strong SECRET_KEY

uvicorn app.main:app --reload
```

Backend runs at `http://localhost:8000`.

- **Swagger UI (API docs):** `http://localhost:8000/docs`
- **ReDoc:** `http://localhost:8000/redoc`

### API Endpoints (v1)

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/v1/auth/register` | none | Register a new user |
| POST | `/api/v1/auth/login` | none | Log in, returns JWT + user |
| GET | `/api/v1/users/me` | user | Current user profile |
| GET | `/api/v1/users` | admin | List all users |
| POST | `/api/v1/tasks` | user | Create a task |
| GET | `/api/v1/tasks` | user | List own tasks (admin sees all) |
| GET | `/api/v1/tasks/{id}` | owner/admin | Get one task |
| PUT | `/api/v1/tasks/{id}` | owner/admin | Update a task |
| DELETE | `/api/v1/tasks/{id}` | owner/admin | Delete a task |

All errors return JSON in the form `{"detail": "..."}` with the appropriate HTTP status code
(400, 401, 403, 404, 422).

## 3. Frontend Setup

```bash
cd frontend
npm install

cp .env.example .env
# VITE_API_BASE_URL should point to the backend, e.g. http://localhost:8000

npm run dev
```

Frontend runs at `http://localhost:5173`. It lets you:

- Register a new account
- Log in (JWT stored client-side, attached to every request)
- View a protected dashboard (redirects to `/login` if not authenticated)
- Create, edit, and delete tasks
- See success/error messages returned by the API

## Security Notes

- Passwords are hashed with bcrypt, never stored in plain text.
- JWTs are signed with `SECRET_KEY` (set your own in `.env`) and expire after
  `ACCESS_TOKEN_EXPIRE_MINUTES`.
- All task routes are protected; a regular `user` can only read/update/delete their own tasks,
  while an `admin` can access every task and list all users.
- Input is validated with Pydantic (`min_length`/`max_length`, `EmailStr`, enums for `role`/`status`).

## Scalability Note

See [`SCALABILITY.md`](./SCALABILITY.md).
