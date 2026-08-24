export default function History({ items, onSelect, onDelete, activeId }) {
  if (!items.length) {
    return <p className="text-sm text-slate-500">No past runs yet.</p>;
  }

  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li
          key={item._id}
          className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-sm cursor-pointer transition ${
            activeId === item._id
              ? "border-accent bg-panel"
              : "border-slate-800 hover:border-slate-600"
          }`}
          onClick={() => onSelect(item)}
        >
          <div className="min-w-0">
            <p className="truncate font-medium">{item.topic}</p>
            <p className="text-xs text-slate-500">
              {item.status === "failed" ? "Failed" : new Date(item.createdAt).toLocaleDateString()}
            </p>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(item._id);
            }}
            className="text-xs text-slate-500 hover:text-red-400 shrink-0"
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}
