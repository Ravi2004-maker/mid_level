# Absolute-Beginner to AI Engineer Learning Platform

Welcome to the ultimate immersive learning ecosystem. This platform is designed to take you from absolute beginner to a strong mid-level AI and Backend Engineer.

## 🚀 The Architecture
The platform is built using modern, scalable, industry-standard technologies:
- **Frontend**: Next.js 14, React, TypeScript, TailwindCSS, framer-motion.
- **Backend**: FastAPI (Python) for AI operations and Express (Node.js) for traditional auth/REST architectures.
- **Databases**: PostgreSQL (Relational Data), Redis (Caching and Queues).
- **AI Stack**: OpenAI, LangChain, Vector Databases (PgVector/Chroma), Agents.
- **DevOps**: Docker, Docker Compose.

## 📚 Curriculum Highlights
This platform contains hundreds of interactive lessons ranging across:
1. **Data Structures & Algorithms (DSA)**: From brute force to optimal solutions, complete with visualizations and dry runs.
2. **Backend Architecture**: Authentication, APIs, Caching, Request Validation, Middleware.
3. **AI Engineering**: Embeddings, RAG (Retrieval-Augmented Generation), Prompt Engineering, and Agent Orchestration.
4. **System Design**: Architectural breakdowns of Netflix, YouTube, Uber, and more.

## 🛠 Getting Started
### Prerequisites
- Docker and Docker Compose
- Node.js (v20+)
- Python 3.11+

### Running the Services
Start the databases (Postgres and Redis):
`docker-compose up -d`

Start the Frontend (Next.js):
`cd frontend && npm start`

Start the Node API:
`cd backend/node-api && node server.js`

Start the FastAPI AI Service:
`cd backend/fastapi && source venv/bin/activate && uvicorn main:app --reload`
