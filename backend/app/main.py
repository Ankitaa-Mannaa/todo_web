from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import auth, users, notes, todos, join_requests, organizations
from app.api.routes import calendar_routes

app = FastAPI(title="Org Notes & Todos")

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://116.202.210.102:5175"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,          
    allow_credentials=True,
    allow_methods=["*"],            
    allow_headers=["*"],            
)

app.include_router(auth.router, prefix="/auth", tags=["auth"])
app.include_router(users.router, prefix="/users", tags=["users"])
app.include_router(notes.router, prefix="/notes", tags=["notes"])
app.include_router(todos.router, prefix="/todos", tags=["todos"])
app.include_router(join_requests.router, prefix="/join-requests", tags=["join-requests"])
app.include_router(organizations.router, prefix="/organizations", tags=["organizations"])
app.include_router(calendar_routes.router)
