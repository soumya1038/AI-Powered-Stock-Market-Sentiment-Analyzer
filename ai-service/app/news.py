import os
from datetime import datetime, timezone
from typing import Any
from urllib.parse import quote_plus

import requests
from bs4 import BeautifulSoup
from dotenv import load_dotenv

load_dotenv()

REQUEST_TIMEOUT_SECONDS = int(os.getenv("REQUEST_TIMEOUT_SECONDS", "12"))
DEFAULT_ARTICLE_LIMIT = int(os.getenv("DEFAULT_ARTICLE_LIMIT", "12"))


def fetch_news(ticker: str, limit: int | None = None) -> list[dict[str, Any]]:
    article_limit = min(limit or DEFAULT_ARTICLE_LIMIT, 25)
    provider = os.getenv("NEWS_PROVIDER", "yahoo").lower()

    if os.getenv("NEWS_API_KEY") and provider == "newsapi":
        articles = _fetch_from_newsapi(ticker, article_limit)
        if articles:
            return articles

    return _fetch_from_yahoo_rss(ticker, article_limit)


def _fetch_from_newsapi(ticker: str, limit: int) -> list[dict[str, Any]]:
    response = requests.get(
        "https://newsapi.org/v2/everything",
        params={
            "q": f"{ticker} stock OR {ticker} earnings OR {ticker} market",
            "language": "en",
            "sortBy": "publishedAt",
            "pageSize": limit,
            "apiKey": os.getenv("NEWS_API_KEY"),
        },
        timeout=REQUEST_TIMEOUT_SECONDS,
    )
    response.raise_for_status()
    payload = response.json()

    articles: list[dict[str, Any]] = []
    for item in payload.get("articles", []):
        articles.append(
            {
                "title": item.get("title") or "",
                "summary": item.get("description") or "",
                "url": item.get("url") or "",
                "source": (item.get("source") or {}).get("name") or "NewsAPI",
                "publishedAt": item.get("publishedAt"),
            }
        )
    return [article for article in articles if article["title"]][:limit]


def _fetch_from_yahoo_rss(ticker: str, limit: int) -> list[dict[str, Any]]:
    response = requests.get(
        f"https://feeds.finance.yahoo.com/rss/2.0/headline?s={quote_plus(ticker)}&region=US&lang=en-US",
        timeout=REQUEST_TIMEOUT_SECONDS,
        headers={"User-Agent": "stock-sentiment-analyzer/0.1"},
    )
    response.raise_for_status()

    soup = BeautifulSoup(response.text, "xml")
    items = soup.find_all("item")[:limit]
    articles: list[dict[str, Any]] = []

    for item in items:
        published_at = _parse_rss_date(_text(item, "pubDate"))
        articles.append(
            {
                "title": _text(item, "title"),
                "summary": _text(item, "description"),
                "url": _text(item, "link"),
                "source": "Yahoo Finance",
                "publishedAt": published_at,
            }
        )

    return [article for article in articles if article["title"]]


def _text(item: Any, tag: str) -> str:
    node = item.find(tag)
    return node.get_text(strip=True) if node else ""


def _parse_rss_date(value: str) -> str:
    if not value:
        return datetime.now(timezone.utc).isoformat()

    try:
        parsed = datetime.strptime(value, "%a, %d %b %Y %H:%M:%S %z")
        return parsed.isoformat()
    except ValueError:
        return datetime.now(timezone.utc).isoformat()

