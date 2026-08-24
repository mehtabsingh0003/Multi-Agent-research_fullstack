export default function ResultCard({ result }) {
  if (!result) return null;

  return (
    <div className="rounded-xl border border-slate-700 bg-panel p-6">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold text-accent">{result.topic}</h2>
        <span className="text-xs text-slate-400">
          {new Date(result.createdAt).toLocaleString()}
        </span>
      </div>
      <article className="prose prose-invert prose-sm max-w-none whitespace-pre-wrap leading-relaxed text-slate-200">
        {result.article}
      </article>
    </div>
  );
}
