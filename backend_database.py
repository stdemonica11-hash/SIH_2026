"""
IP-SAKTI Sahayak
Database Module
"""

import json
from pathlib import Path

from config import VECTOR_DB_DIR


# =========================================================
# DATABASE DIRECTORY
# =========================================================

def initialize_database():
    """Create the database directory if it does not exist."""

    path = Path(VECTOR_DB_DIR)

    path.mkdir(
        parents=True,
        exist_ok=True
    )

    return path


# =========================================================
# SAVE DATA
# =========================================================

def save_data(
    filename,
    data
):
    """Save data as a JSON file."""

    database_path = initialize_database()

    file_path = (
        database_path / filename
    )

    with open(
        file_path,
        "w",
        encoding="utf-8"
    ) as file:

        json.dump(
            data,
            file,
            ensure_ascii=False,
            indent=4
        )

    return str(file_path)


# =========================================================
# LOAD DATA
# =========================================================

def load_data(filename):
    """Load data from a JSON file."""

    database_path = initialize_database()

    file_path = (
        database_path / filename
    )

    if not file_path.exists():
        return None

    try:

        with open(
            file_path,
            "r",
            encoding="utf-8"
        ) as file:

            return json.load(file)

    except (
        json.JSONDecodeError,
        OSError
    ):

        return None


# =========================================================
# DELETE DATA
# =========================================================

def delete_data(filename):
    """Delete a stored JSON file."""

    database_path = initialize_database()

    file_path = (
        database_path / filename
    )

    if file_path.exists():

        file_path.unlink()

        return True

    return False