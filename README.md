# AI Resume Analyzer

A full-stack laboratory project that processes and analyzes PDF resumes. It uses FastAPI and PyPDFLoader to extract content and ChatOllama (Llama 3.2) to generate structured JSON responses based on the CV data.

```
.
├── app/ # FastAPI + LangChain + Ollama logic
│ ├── main.py # API entry point
├── frontend-ia/ # UI components and logic
│ ├── src/
│ └── package.json
├── .gitignore # Global git exclusions
└── README.md
```

## Tech Stack

Backend

- Framework: FastAPI
- Orchestration: LangChain
- LLM Engine: Ollama (Llama 3)
- Environment Management: MiniConda (environment.yml)

Frontend

- Build Tool: Vite
- Library: React
- Language: TypeScript

## Prerequisites

- Ollama: Installed and running (ollama.com).
- LLM Model: ollama pull llama3.2.
- Miniconda.
- Node.js: To run the Vite dev server.
