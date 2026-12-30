from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker

from .config import settings

# SQLite needs check_same_thread=False so FastAPI's threadpool can share the connection.
connect_args = {"check_same_thread": False} if settings.database_url.startswith("sqlite") else {}

# SQLite pool is per-connection; keep a conventional pool otherwise.
engine = create_engine(
    settings.database_url,
    connect_args=connect_args,
    pool_pre_ping=True,
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


class Base(DeclarativeBase):
    pass


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
