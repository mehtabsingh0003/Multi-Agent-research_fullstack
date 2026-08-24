import { useEffect, useState } from "react";
import ResearchForm from "./components/ResearchForm.jsx";
import ResultCard from "./components/ResultCard.jsx";
import History from "./components/History.jsx";

const API_BASE = "/api/research";

export default function App() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);

  const loadHistory = async () => {
    try {
      const res = await fetch(API_BASE);
      const data = await res.json();
      setHistory(data);
    } catch (err) {
      console.error("Failed to load history", err);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const handleSubmit = async (topic) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(API_BASE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setResult(data);
      loadHistory();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
    if (result?._id === id) setResult(null);
    loadHistory();
  };

  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-800 px-6 py-5">
        <h1 className="text-xl font-bold tracking-tight">
          CrewAI Research Studio
        </h1>
        <p className="text-sm text-slate-400">
          Researcher → Writer → Editor, orchestrated by CrewAI, running on Mistral.
        </p>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8">
        <aside>
          <h2 className="text-sm font-semibold text-slate-400 mb-3 uppercase tracking-wide">
            Past runs
          </h2>
          <History
            items={history}
            onSelect={setResult}
            onDelete={handleDelete}
            activeId={result?._id}
          />
        </aside>

        <section className="space-y-6">
          <ResearchForm onSubmitted={handleSubmit} loading={loading} />

          {error && (
            <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {error}
            </div>
          )}

          {loading && (
            <div className="text-sm text-slate-400 animate-pulse">
              Crew is researching, writing, and editing — this can take a minute…
            </div>
          )}

          <ResultCard result={result} />
        </section>
      </main>
    </div>
  );
}
