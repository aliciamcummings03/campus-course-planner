import { STATUS_OPTIONS, daysUntil, formatDueDate, isOverdue } from "../utils";

const typeStyles = {
  Assignment: "bg-blue-100 text-blue-700",
  Quiz: "bg-purple-100 text-purple-700",
  Exam: "bg-red-100 text-red-700",
  Project: "bg-emerald-100 text-emerald-700",
};

// turns the due date into a friendly label like "Due tomorrow"
function dueLabel(assignment) {
  const days = daysUntil(assignment.dueDate);
  if (assignment.status === "Complete") return formatDueDate(assignment.dueDate);
  if (days < -1) return `${Math.abs(days)} days overdue`;
  if (days === -1) return "1 day overdue";
  if (days === 0) return "Due today";
  if (days === 1) return "Due tomorrow";
  return `Due ${formatDueDate(assignment.dueDate)}`;
}

function dueLabelColor(assignment) {
  if (assignment.status === "Complete") return "text-gray-400";
  const days = daysUntil(assignment.dueDate);
  if (days < 0) return "text-red-600 font-medium";
  if (days <= 2) return "text-amber-600 font-medium";
  return "text-gray-500";
}

function AssignmentCard({
  assignment,
  course,
  onToggleComplete,
  onStatusChange,
  onDelete,
}) {
  const complete = assignment.status === "Complete";

  return (
    <div
      className={`bg-white rounded-xl border p-4 ${
        isOverdue(assignment) ? "border-red-200" : "border-gray-200"
      } ${complete ? "opacity-60" : ""}`}
    >
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={complete}
          onChange={onToggleComplete}
          className="mt-1 h-4 w-4 accent-indigo-600 cursor-pointer"
          title={complete ? "Mark as not done" : "Mark as complete"}
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h4
              className={`font-medium text-gray-900 ${
                complete ? "line-through" : ""
              }`}
            >
              {assignment.title}
            </h4>
            <span
              className={`text-xs font-medium px-2 py-0.5 rounded ${
                typeStyles[assignment.type] || "bg-gray-100 text-gray-600"
              }`}
            >
              {assignment.type}
            </span>
          </div>

          <p className="text-sm text-gray-500 mt-0.5">
            {course ? `${course.code ? course.code + " · " : ""}${course.name}` : "No class"}
          </p>

          {assignment.notes && (
            <p className="text-sm text-gray-400 mt-1">{assignment.notes}</p>
          )}

          <div className="flex items-center justify-between gap-2 mt-2 flex-wrap">
            <span className={`text-sm ${dueLabelColor(assignment)}`}>
              {dueLabel(assignment)}
            </span>
            <div className="flex items-center gap-1">
              <select
                value={assignment.status}
                onChange={(e) => onStatusChange(e.target.value)}
                className="text-xs border border-gray-300 rounded-lg px-2 py-1 text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <button
                onClick={onDelete}
                className="text-xs text-gray-400 hover:text-red-600 px-2 py-1 rounded hover:bg-gray-50"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AssignmentCard;
