from contextlib import contextmanager
from pathlib import Path
import os
import sqlite3

BASE_DIR = Path(__file__).resolve().parents[1]
DB_PATH = Path(os.environ.get("QATRA_DB_PATH", BASE_DIR / "qatra.db"))

SCHEMA = """
CREATE TABLE IF NOT EXISTS water_points (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    area TEXT NOT NULL,
    time TEXT NOT NULL,
    type TEXT NOT NULL,
    status TEXT NOT NULL CHECK(status IN ('available', 'soon', 'empty', 'nothing')),
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_water_points_area ON water_points(area);
CREATE INDEX IF NOT EXISTS idx_water_points_status ON water_points(status);
CREATE INDEX IF NOT EXISTS idx_water_points_type ON water_points(type);
"""

@contextmanager
def get_connection():
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    try:
        yield connection
        connection.commit()
    except Exception:
        connection.rollback()
        raise
    finally:
        connection.close()

def init_db() -> None:
    with get_connection() as connection:
        connection.executescript(SCHEMA)
