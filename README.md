# 🧠 CrewAI Research Studio

> **Multi-Agent AI Research & Content Generation Platform**

A full-stack AI research automation application built with **React, Node.js/Express, Python/FastAPI, CrewAI, Mistral, Serper, and MongoDB**.

The application uses a three-agent CrewAI workflow:

**Researcher → Writer → Editor**

Users enter a research topic from the React dashboard. The Node/Express backend sends the request to the Python CrewAI service, where agents research current information using Serper, generate an article using Mistral, and polish the final result. Completed research runs are persisted in MongoDB.

---

## 🚀 Features

- 🤖 Multi-agent AI workflow using CrewAI
- 🔎 Web research using Serper
- 🧠 Mistral LLM for agent reasoning and content generation
- ✍️ Researcher → Writer → Editor pipeline
- ⚡ FastAPI microservice for CrewAI
- 🌐 Node.js/Express REST API
- ⚛️ React + Vite + Tailwind frontend
- 🍃 MongoDB Atlas persistence
- 📚 Research history
- 🔍 View individual research runs
- 🗑️ Delete research runs
- ☁️ Deployment-ready architecture

---

## 🏗️ Architecture

```text
┌──────────────────────┐
│   React + Vite       │
│      Frontend        │
│     Port 5173        │
└──────────┬───────────┘
           │
           │ HTTP / REST API
           ▼
┌──────────────────────┐
│   Node.js/Express    │
│      Backend         │
│     Port 5000        │
└──────────┬───────────┘
           │
           ├──────────────────────► MongoDB Atlas
           │
           │ HTTP
           ▼
┌──────────────────────┐
│   Python/FastAPI     │
│    CrewAI Service    │
│     Port 8001        │
└──────────┬───────────┘
           │
           ├──────────────► Mistral
           │
           └──────────────► Serper
```

### Agent workflow

```text
User enters topic
       │
       ▼
Researcher Agent
       │
       │ Serper web search
       ▼
Research findings
       │
       ▼
Writer Agent
       │
       ▼
Draft article
       │
       ▼
Editor Agent
       │
       ▼
Final publish-ready article
       │
       ▼
Node Backend
       │
       ▼
MongoDB
```

---

# 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| Backend | Node.js, Express |
| AI Service | Python, FastAPI |
| Agent Framework | CrewAI |
| LLM | Mistral |
| Web Search | Serper |
| Database | MongoDB / MongoDB Atlas |
| Python Server | Uvicorn |
| Deployment | Render + Vercel/Netlify |
| Version Control | Git + GitHub |

---

# 📁 Project Structure

```text
research-crew-mern/
│
├── python-service/
│   ├── main.py
│   ├── crew_service.py
│   ├── requirements.txt
│   ├── .env.example
│   └── ...
│
├── backend/
│   ├── package.json
│   ├── .env.example
│   └── ...
│
├── frontend/
│   ├── package.json
│   ├── src/
│   ├── vite.config.js
│   └── ...
│
├── .gitignore
└── README.md
```

---

# ✅ Prerequisites

Install the following before running the project:

- Node.js 18+
- Python 3.10+
- Git
- MongoDB Atlas account or local MongoDB
- Mistral API key
- Serper API key

---

# 🔑 API Keys

You need:

### Mistral

Create a Mistral API key from the Mistral console:

https://console.mistral.ai/

### Serper

Create a Serper API key:

https://serper.dev/

### MongoDB Atlas

MongoDB Atlas:

https://www.mongodb.com/atlas

For this project, a free MongoDB Atlas cluster is sufficient for development and portfolio usage.

---

# 🖥️ Local Setup

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/research-crew-mern.git
cd research-crew-mern
```

The application contains three services, so run each service in a separate terminal.

---

# 1️⃣ Python CrewAI Service

Open Terminal 1:

```bash
cd python-service
```

## Create virtual environment

### Windows PowerShell

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

If PowerShell blocks activation:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\venv\Scripts\Activate.ps1
```

### macOS/Linux

```bash
python3 -m venv venv
source venv/bin/activate
```

## Install dependencies

```bash
pip install -r requirements.txt
```

If your CrewAI/Mistral setup requires LiteLLM:

```bash
pip install litellm
```

## Create environment file

### Windows

```powershell
Copy-Item .env.example .env
```

### macOS/Linux

```bash
cp .env.example .env
```

Set:

```env
MISTRAL_API_KEY=your_mistral_api_key
SERPER_API_KEY=your_serper_api_key
```

Start the service:

```bash
python main.py
```

The local Python service runs on:

```text
http://localhost:8001
```

Test:

```text
http://localhost:8001/health
```

Expected:

```json
{
  "status": "ok"
}
```

---

# 2️⃣ Node.js Backend

Open Terminal 2.

From the project root:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create the environment file.

### Windows

```powershell
Copy-Item .env.example .env
```

### macOS/Linux

```bash
cp .env.example .env
```

Configure:

```env
PORT=5000
MONGO_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/AIResearchDB
CREW_SERVICE_URL=http://localhost:8001
```

Start the backend:

```bash
npm run dev
```

The backend runs locally on:

```text
http://localhost:5000
```

Test:

```text
http://localhost:5000/health
```

Expected:

```json
{
  "status": "ok"
}
```

---

# 3️⃣ React Frontend

Open Terminal 3:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start Vite:

```bash
npm run dev
```

The frontend runs on:

```text
http://localhost:5173
```

Open it in your browser.

---

# 🔐 Environment Variables

## Python Service

File:

```text
python-service/.env
```

```env
MISTRAL_API_KEY=your_mistral_api_key
SERPER_API_KEY=your_serper_api_key
```

## Node Backend

File:

```text
backend/.env
```

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
CREW_SERVICE_URL=http://localhost:8001
```

## Frontend

During local development, the Vite proxy can forward `/api` requests to the Node backend.

For production, configure:

```env
VITE_API_BASE=https://your-backend.onrender.com
```

Do **not** commit `.env` files.

---

# 🔌 API Reference

The Node backend exposes the following API routes:

| Method | Route | Description |
|---|---|---|
| POST | `/api/research` | Run the CrewAI research workflow |
| GET | `/api/research` | Get recent research runs |
| GET | `/api/research/:id` | Get one research run |
| DELETE | `/api/research/:id` | Delete a research run |
| GET | `/health` | Backend health check |

### Run research

Request:

```http
POST /api/research
Content-Type: application/json
```

Body:

```json
{
  "topic": "AI agents in enterprise software"
}
```

The backend sends the topic to the Python CrewAI service.

---

# 🧩 Why Three Services?

CrewAI is a Python framework, so the AI-agent logic is isolated in a Python/FastAPI microservice.

The Node.js backend acts as the main application API.

React communicates only with Node.js.

```text
React
  │
  ▼
Node/Express
  │
  ├──► MongoDB
  │
  ▼
Python/FastAPI
  │
  ├──► CrewAI
  ├──► Mistral
  └──► Serper
```

This separation makes the system easier to maintain and allows each service to be deployed independently.

---

# ☁️ Deployment

Recommended deployment:

```text
Frontend      → Vercel / Netlify
Node Backend  → Render
Python API    → Render
Database      → MongoDB Atlas
```

---

## 1. MongoDB Atlas

Create or use an Atlas cluster.

Create a database:

```text
AIResearchDB
```

Create a collection:

```text
research
```

Create a database user and configure network access.

Copy the MongoDB connection string:

```text
mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/AIResearchDB
```

Use it as:

```env
MONGO_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/AIResearchDB
```

---

# 2. Deploy Python Service to Render

Push the repository to GitHub first.

Create a new Render Web Service and connect the GitHub repository.

Set:

```text
Root Directory:
python-service
```

Build command:

```bash
pip install -r requirements.txt
```

Start command:

```bash
uvicorn main:app --host 0.0.0.0 --port $PORT
```

Add environment variables:

```text
MISTRAL_API_KEY
SERPER_API_KEY
```

Deploy.

Render will provide a URL such as:

```text
https://your-crew-service.onrender.com
```

Test:

```text
https://your-crew-service.onrender.com/health
```

---

# 3. Deploy Node Backend to Render

Create another Render Web Service using the same repository.

Set:

```text
Root Directory:
backend
```

Build command:

```bash
npm install
```

Start command:

```bash
npm start
```

Add:

```env
MONGO_URI=mongodb+srv://...
CREW_SERVICE_URL=https://your-crew-service.onrender.com
```

Do not use:

```text
http://localhost:8001
```

in production.

After deployment, you'll get something like:

```text
https://your-crew-backend.onrender.com
```

Test:

```text
https://your-crew-backend.onrender.com/health
```

---

# 4. Deploy React Frontend

Deploy the `frontend` directory using Vercel, Netlify, or another static hosting provider.

Set:

```text
Root Directory:
frontend
```

Build command:

```bash
npm run build
```

Output directory:

```text
dist
```

For production, configure:

```env
VITE_API_BASE=https://your-crew-backend.onrender.com
```

Your frontend should use:

```javascript
const API_BASE = import.meta.env.VITE_API_BASE;
```

and call:

```javascript
`${API_BASE}/api/research`
```

After deployment, update your backend CORS configuration to allow your deployed frontend domain.

---

# 🧪 Production Architecture

```text
                         ┌─────────────────────┐
                         │      User           │
                         └──────────┬──────────┘
                                    │
                                    ▼
                         ┌─────────────────────┐
                         │ React / Vercel      │
                         └──────────┬──────────┘
                                    │
                                    ▼
                         ┌─────────────────────┐
                         │ Node / Render       │
                         │ Express API         │
                         └──────┬─────────┬────┘
                                │         │
                    ┌───────────┘         └────────────┐
                    ▼                                  ▼
          ┌──────────────────┐              ┌─────────────────┐
          │ Python / Render  │              │ MongoDB Atlas   │
          │ FastAPI + CrewAI │              │ Research History│
          └────────┬─────────┘              └─────────────────┘
                   │
             ┌─────┴─────┐
             ▼           ▼
         Mistral       Serper
```

---

# ⚠️ Free-Tier Notes

Free hosting is useful for a portfolio or college project, but it can have limitations.

For example:

- Free services may sleep when idle.
- The first request after inactivity can take longer.
- CrewAI execution itself can take time.
- Long synchronous HTTP requests can eventually become inconvenient for production.

For a more production-grade architecture, consider:

```text
BullMQ + Redis
       ↓
Background Job
       ↓
CrewAI
       ↓
Polling / WebSocket / SSE
```

This would prevent the frontend from waiting for the entire CrewAI workflow in one HTTP request.

---

# 🔒 Security

Never commit API keys or passwords.

Your `.gitignore` should contain:

```gitignore
node_modules/
venv/
.env
dist/
__pycache__/
*.pyc
```

Never commit:

```text
MISTRAL_API_KEY
SERPER_API_KEY
MONGO_URI
Database passwords
```

If an API key is accidentally pushed to GitHub, revoke/rotate it immediately.

---

# 🛣️ Roadmap

Possible future improvements:

- [ ] Authentication with JWT
- [ ] Per-user research history
- [ ] BullMQ + Redis job queue
- [ ] Streaming agent progress
- [ ] Server-Sent Events
- [ ] WebSockets
- [ ] PDF export
- [ ] Markdown export
- [ ] Research source citations
- [ ] Agent execution logs
- [ ] Research analytics dashboard
- [ ] Docker support
- [ ] CI/CD with GitHub Actions

---

# 🎯 Example Use Cases

The platform can be used for:

- Technology research
- Market research
- AI trend analysis
- Competitive research
- Product research
- Academic topic exploration
- Technical article generation
- Enterprise technology analysis

Example topics:

```text
AI agents in enterprise software
RAG vs fine-tuning
Future of cloud computing
Generative AI in healthcare
Multi-agent systems
AI coding assistants
```

---

# 📊 Agent Responsibilities

### 🔎 Researcher

Responsible for:

- Searching the web
- Finding current information
- Collecting important facts
- Checking sources
- Passing research to the Writer

### ✍️ Writer

Responsible for:

- Reading research findings
- Creating a structured article
- Making technical concepts understandable
- Maintaining technical accuracy

### 📝 Editor

Responsible for:

- Proofreading
- Improving structure
- Correcting grammar
- Improving clarity and tone
- Producing the final article

---

# 🧠 Core AI Workflow

```text
                    Topic
                      │
                      ▼
              ┌───────────────┐
              │   Researcher  │
              │    Agent      │
              └───────┬───────┘
                      │
                Serper Search
                      │
                      ▼
               Research Facts
                      │
                      ▼
              ┌───────────────┐
              │    Writer     │
              │     Agent     │
              └───────┬───────┘
                      │
                      ▼
                Draft Article
                      │
                      ▼
              ┌───────────────┐
              │    Editor     │
              │     Agent     │
              └───────┬───────┘
                      │
                      ▼
              Final Article
```

---

# 👨‍💻 Author

**Mehtab Singh**

Computer Science & Engineering

Interested in:

- Generative AI
- AI Agents
- Backend Development
- Full-Stack Development
- Distributed Systems
- Data Structures & Algorithms

---

# 📄 License

MIT License — feel free to use, modify, and extend this project for learning and portfolio purposes.