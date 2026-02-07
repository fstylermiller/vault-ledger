# VaultLedger

Local-first financial Q&A app that indexes your documents with OCR and retrieval-augmented generation (RAG). It runs fully on your machine using Ollama for models and Qdrant for vector search. The UI is a React/Vite app with a Node/Express API backend.

## What it does

- Ingests PDF, TXT, PNG, JPG/JPEG files
- Extracts text (including OCR for images)
- Builds embeddings locally via Ollama
- Stores vectors in Qdrant and answers questions with local models
- Provides a web UI for uploads and Q&A

## Getting started

- Install prerequisites and dependencies in [INSTALLATION.md](INSTALLATION.md)
- Remove the app and data in [UNINSTALLATION.md](UNINSTALLATION.md)

## Run the stack

From the project root:

```bash
docker compose up -d && ollama pull llama3.2 && ollama pull nomic-embed-text && pnpm install && pnpm dev
```

This will start Qdrant, ensure the Ollama models are available, install dependencies, and run both the API and web UI.

## Services and ports

- API: http://localhost:4000
- Web UI: http://localhost:5173
- Qdrant: http://localhost:6333

## Notes

- Answers are informational only and not financial advice.
- For larger documents, OCR and embedding may take longer.
