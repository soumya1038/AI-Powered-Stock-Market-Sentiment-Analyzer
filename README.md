# AI-Powered Stock Market Sentiment Analyzer

A microservice-based stock sentiment dashboard that collects market news, scores article sentiment, stores daily aggregates in MongoDB, and visualizes trends for each user's watchlist.

## Project Goals

- Fetch recent financial news for a stock ticker.
- Analyze each article as positive, negative, or neutral.
- Store daily aggregate sentiment scores in MongoDB.
- Let users manage a watchlist and inspect historical sentiment trends.
- Display recent news with individual sentiment labels in a React dashboard.

## Tech Stack

- Frontend: React, Vite, Tailwind CSS, Chart.js
- Main API: Node.js, Express, MongoDB, Mongoose
- AI Microservice: Python, FastAPI, BeautifulSoup, VADER sentiment
- Scheduler: node-cron for daily sentiment aggregation

## Repository Layout

```text
ai-service/   Python FastAPI service for news collection and sentiment scoring
backend/      Express API for auth, watchlists, persistence, and aggregation
frontend/     React dashboard for users, watchlists, charts, and news
```

## Environment Setup

Create local `.env` files from the templates:

```powershell
Copy-Item backend\.env.example backend\.env
Copy-Item ai-service\.env.example ai-service\.env
Copy-Item frontend\.env.example frontend\.env
```

Add your real MongoDB connection string to `backend/.env` as `MONGO_URI`. Keep secrets in local `.env` files only.

## Install Dependencies

```powershell
npm install --prefix backend
npm install --prefix frontend
python -m pip install -r ai-service/requirements.txt
```

## Run Locally

Start the Python AI service:

```powershell
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000 --app-dir ai-service
```

Start the Node API:

```powershell
npm run dev --prefix backend
```

Start the React frontend:

```powershell
npm run dev --prefix frontend
```

Default local URLs:

- Frontend: `http://localhost:5173`
- Node API: `http://localhost:5000`
- Python AI Service: `http://localhost:8000`

## API Overview

### Python AI Service

- `GET /health`
- `GET /api/news?ticker=AAPL&limit=10`
- `GET /api/sentiment?ticker=AAPL&limit=10`

### Node API

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/watchlist`
- `POST /api/watchlist`
- `DELETE /api/watchlist/:ticker`
- `POST /api/sentiment/:ticker/refresh`
- `GET /api/sentiment/:ticker/history`
- `GET /api/sentiment/:ticker/latest-news`
- `GET /api/sentiment/watchlist/summary`

## Development Phases

1. AI microservice data collection
2. Sentiment scoring
3. Main backend and MongoDB integration
4. React dashboard and visualization

