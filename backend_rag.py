"""
IP-SAKTI Sahayak
RAG (Retrieval-Augmented Generation) Module
"""

import os
from pathlib import Path

from config import DATA_DIR


# =========================================================
# LOAD DOCUMENTS
# =========================================================

def load_documents():
    """
    Load text documents from the IP knowledge-base folder.
    """

    documents = []

    data_path = Path(DATA_DIR)

    if not data_path.exists():
        return documents

    for file_path in data_path.glob("*.txt"):

        try:
            content = file_path.read_text(
                encoding="utf-8"
            )

            if content.strip():

                documents.append({
                    "filename": file_path.name,
                    "content": content
                })

        except Exception as error:

            print(
                f"Error reading {file_path}: {error}"
            )

    return documents


# =========================================================
# SIMPLE DOCUMENT RETRIEVAL
# =========================================================

def retrieve_documents(
    query,
    documents,
    top_k=3
):
    """
    Retrieve documents using simple keyword matching.

    This is a basic implementation.
    A vector database can replace this later.
    """

    if not query or not documents:
        return []

    query_words = set(
        query.lower().split()
    )

    scored_documents = []

    for document in documents:

        content = document[
            "content"
        ].lower()

        score = 0

        for word in query_words:

            if len(word) > 2:
                score += content.count(word)

        if score > 0:

            scored_documents.append(
                (
                    score,
                    document
                )
            )

    scored_documents.sort(
        key=lambda item: item[0],
        reverse=True
    )

    return [
        document
        for score, document
        in scored_documents[:top_k]
    ]


# =========================================================
# BUILD CONTEXT
# =========================================================

def build_context(documents):
    """
    Combine retrieved documents into one context string.
    """

    if not documents:
        return ""

    context_parts = []

    for document in documents:

        context_parts.append(
            f"Source: {document['filename']}\n"
            f"{document['content']}"
        )

    return "\n\n".join(
        context_parts
    )


# =========================================================
# RAG SEARCH
# =========================================================

def search_knowledge_base(
    query,
    top_k=3
):
    """
    Search the IP knowledge base and return
    relevant context and source names.
    """

    documents = load_documents()

    results = retrieve_documents(
        query,
        documents,
        top_k
    )

    context = build_context(
        results
    )

    sources = [
        document["filename"]
        for document in results
    ]

    return {
        "context": context,
        "sources": sources
    }