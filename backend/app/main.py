from fastapi import FastAPI
from app.api.routes import auth, users, notes, todos, join_requests

app = FastAPI(title="Org Notes & Todos")

app.include_router(auth.router, prefix="/auth", tags=["auth"])
app.include_router(users.router, prefix="/users", tags=["users"])
app.include_router(notes.router, prefix="/notes", tags=["notes"])
app.include_router(todos.router, prefix="/todos", tags=["todos"])
app.include_router(join_requests.router, prefix="/join-requests", tags=["join-requests"])
