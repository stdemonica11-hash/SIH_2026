import os
from dotenv import load_dotenv

load_dotenv()


# Application settings
APP_NAME = "IP-SAKTI Sahayak"
APP_VERSION = "1.0.0"
DEBUG = os.getenv("DEBUG", "True").lower() == "true"


# Server settings
HOST = os.getenv("HOST", "0.0.0.0")
PORT = int(os.getenv("PORT", "8000"))


# AI settings
MODEL_NAME = os.getenv(
    "MODEL_NAME",
    "default-model"
)

EMBEDDING_MODEL = os.getenv(
    "EMBEDDING_MODEL",
    "default-embedding-model"
)


# Data settings
DATA_DIR = os.getenv(
    "DATA_DIR",
    "../data/ip_documents"
)

VECTOR_DB_DIR = os.getenv(
    "VECTOR_DB_DIR",
    "../data/vector_db"
)