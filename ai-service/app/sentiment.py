from datetime import datetime, timezone
from statistics import mean
from typing import Any

from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer

analyzer = SentimentIntensityAnalyzer()


def score_articles(articles: list[dict[str, Any]]) -> tuple[list[dict[str, Any]], dict[str, Any]]:
    scored_articles = []

    for article in articles:
        text = f"{article.get('title', '')}. {article.get('summary', '')}".strip()
        score = analyzer.polarity_scores(text)["compound"]
        label = label_from_score(score)
        scored_articles.append(
            {
                **article,
                "sentiment": {
                    "score": round(score, 4),
                    "label": label,
                },
            }
        )

    average_score = mean([article["sentiment"]["score"] for article in scored_articles]) if scored_articles else 0
    return scored_articles, {
        "averageScore": round(average_score, 4),
        "label": label_from_score(average_score),
        "articleCount": len(scored_articles),
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }


def label_from_score(score: float) -> str:
    if score >= 0.05:
        return "positive"
    if score <= -0.05:
        return "negative"
    return "neutral"

