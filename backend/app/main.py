from fastapi import FastAPI, Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.api.v1 import auth, tasks, users
from app.db.database import Base, engine

# Create tables (for a production app you would use Alembic migrations instead)
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Task Manager API",
    description="Scalable REST API with JWT authentication and role-based access control.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    return JSONResponse(
        status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
        content={"detail": exc.errors()},
    )


@app.get("/", tags=["health"])
def health_check():
    return {"status": "ok", "service": "task-manager-api"}


app.include_router(auth.router)
app.include_router(users.router)
app.include_router(tasks.router)
