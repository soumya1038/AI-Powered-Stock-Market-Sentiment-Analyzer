import { ExternalLink, Newspaper } from "lucide-react";

const sentimentClasses = {
  positive: "bg-emerald-50 text-emerald-700",
  neutral: "bg-slate-100 text-slate-600",
  negative: "bg-red-50 text-red-700"
};

function NewsList({ articles }) {
  return (
    <section id="news" className="rounded-md border border-line bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Newspaper size={18} className="text-brand" />
          <h3 className="text-lg font-semibold">Recent News</h3>
        </div>
      </div>

      <div className="divide-y divide-line">
        {articles.length ? (
          articles.map((article) => (
            <article className="grid gap-3 py-4 md:grid-cols-[1fr_auto]" key={`${article.title}-${article.url}`}>
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2 text-xs font-semibold text-muted">
                  <span>{article.source || "Unknown"}</span>
                  {article.publishedAt ? <span>{new Date(article.publishedAt).toLocaleDateString()}</span> : null}
                </div>
                <h4 className="text-sm font-semibold leading-6">{article.title}</h4>
                {article.summary ? <p className="mt-1 line-clamp-2 text-sm leading-6 text-muted">{article.summary}</p> : null}
              </div>
              <div className="flex items-center gap-2 md:justify-end">
                <span
                  className={`rounded px-2.5 py-1 text-xs font-bold capitalize ${
                    sentimentClasses[article.label] || sentimentClasses.neutral
                  }`}
                >
                  {article.label}
                </span>
                {article.url ? (
                  <a
                    aria-label={`Open ${article.title}`}
                    className="grid h-9 w-9 place-items-center rounded-md border border-line text-muted transition hover:border-brand hover:text-brand"
                    href={article.url}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <ExternalLink size={16} />
                  </a>
                ) : null}
              </div>
            </article>
          ))
        ) : (
          <div className="rounded-md bg-slate-50 px-4 py-10 text-center text-sm text-muted">
            No news has been stored for this stock yet.
          </div>
        )}
      </div>
    </section>
  );
}

export default NewsList;

