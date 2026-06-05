from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware

from .news import fetch_news
from .sentiment import score_articles

app = FastAPI(title="AI Stock Sentiment Service", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health():
    return {"status": "ok", "service": "ai-stock-sentiment-service"}


@app.get("/api/news")
def news(ticker: str = Query(..., min_length=1, max_length=12), limit: int = Query(12, ge=1, le=25)):
    articles = fetch_news(ticker=ticker.upper(), limit=limit)
    if not articles:
        raise HTTPException(status_code=404, detail=f"No news found for {ticker.upper()}.")
    return {"ticker": ticker.upper(), "source": "news-provider", "articles": articles}


@app.get("/api/sentiment")
def sentiment(ticker: str = Query(..., min_length=1, max_length=12), limit: int = Query(12, ge=1, le=25)):
    articles = fetch_news(ticker=ticker.upper(), limit=limit)
    if not articles:
        raise HTTPException(status_code=404, detail=f"No news found for {ticker.upper()}.")

    scored_articles, aggregate = score_articles(articles)
    return {
        "ticker": ticker.upper(),
        "source": "vader",
        "articles": scored_articles,
        "aggregate": aggregate,
    }

