import { useState } from "react";

export default function ResearchForm({ onSubmitted, loading }) {
  const [topic, setTopic] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!topic.trim() || loading) return;
    onSubmitted(topic.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
      <input
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        placeholder="e.g. Retrieval-Augmented Generation in 2026"
        disabled={loading}
        className="flex-1 rounded-lg bg-panel border border-slate-700 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent disabled:opacity-50"
      />
      <button
        type="submit"
        disabled={loading || !topic.trim()}
        className="rounded-lg bg-accent text-ink font-semibold px-5 py-3 text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:brightness-95 transition"
      >
        {loading ? "Running crew…" : "Run research crew"}
      </button>
    </form>
  );
}
