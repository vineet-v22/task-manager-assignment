const STATUS_STYLES = {
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  in_progress: "bg-blue-50 text-blue-700 border-blue-200",
  completed: "bg-green-50 text-green-700 border-green-200",
};

export default function TaskCard({ task, onEdit, onDelete }) {
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-4 flex justify-between items-start gap-4">
      <div className="min-w-0">
        <h3 className="font-medium text-slate-900 truncate">{task.title}</h3>
        {task.description && (
          <p className="text-sm text-slate-500 mt-1 line-clamp-2">
            {task.description}
          </p>
        )}
        <span
          className={`inline-block mt-2 text-xs font-medium border rounded-full px-2 py-0.5 ${STATUS_STYLES[task.status]}`}
        >
          {task.status.replace("_", " ")}
        </span>
      </div>
      <div className="flex gap-2 shrink-0">
        <button
          onClick={() => onEdit(task)}
          className="text-xs font-medium text-indigo-600 hover:text-indigo-800"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="text-xs font-medium text-red-600 hover:text-red-800"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
