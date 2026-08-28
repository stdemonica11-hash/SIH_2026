"""
IP-SAKTI Sahayak
Embedding Module
"""

from typing import List


# =========================================================
# TEXT EMBEDDING
# =========================================================

def create_embedding(text: str) -> List[float]:
    """
    Create an embedding for the given text.

    Placeholder implementation.
    Replace this function with the selected
    embedding model/API during RAG integration.
    """

    if not text:
        return []

    # Temporary placeholder
    return [
        float(len(text)),
        float(len(text.split()))
    ]


# =========================================================
# MULTIPLE EMBEDDINGS
# =========================================================

def create_embeddings(
    texts: List[str]
) -> List[List[float]]:
    """
    Create embeddings for multiple text documents.
    """

    return [
        create_embedding(text)
        for text in texts
    ]


# =========================================================
# EMBEDDING SIMILARITY
# =========================================================

def calculate_similarity(
    embedding_a: List[float],
    embedding_b: List[float]
) -> float:
    """
    Calculate a simple similarity score.

    This is only a placeholder.
    Cosine similarity will be used with
    real embeddings.
    """

    if not embedding_a or not embedding_b:
        return 0.0

    if len(embedding_a) != len(embedding_b):
        return 0.0

    difference = sum(
        abs(a - b)
        for a, b in zip(
            embedding_a,
            embedding_b
        )
    )

    return 1 / (1 + difference)