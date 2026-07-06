import { GRADE_OPTIONS } from "../utils";

function ClassCard({ course, openCount, onEdit, onDelete, onGradeChange }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            {course.code && (
              <span className="bg-indigo-50 text-indigo-700 text-xs font-semibold px-2 py-0.5 rounded">
                {course.code}
              </span>
            )}
            <span className="text-xs text-gray-500">
              {course.credits} credit{course.credits === 1 ? "" : "s"}
            </span>
          </div>
          <h3 className="font-semibold text-gray-900 mt-1">{course.name}</h3>
        </div>
        <div className="flex gap-1 shrink-0">
          <button
            onClick={onEdit}
            className="text-xs text-gray-500 hover:text-indigo-600 px-2 py-1 rounded hover:bg-gray-50"
          >
            Edit
          </button>
          <button
            onClick={onDelete}
            className="text-xs text-gray-500 hover:text-red-600 px-2 py-1 rounded hover:bg-gray-50"
          >
            Delete
          </button>
        </div>
      </div>

      <div className="mt-2 text-sm text-gray-600 space-y-0.5">
        {course.professor && <p>{course.professor}</p>}
        {course.schedule && <p>🕐 {course.schedule}</p>}
        {course.location && <p>📍 {course.location}</p>}
      </div>

      <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
        <span className="text-sm text-gray-500">
          {openCount === 0
            ? "All caught up 🎉"
            : `${openCount} open task${openCount === 1 ? "" : "s"}`}
        </span>
        <label className="flex items-center gap-2 text-sm text-gray-600">
          Grade:
          <select
            value={course.grade}
            onChange={(e) => onGradeChange(e.target.value)}
            className="border border-gray-300 rounded-lg px-2 py-1 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">--</option>
            {GRADE_OPTIONS.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}

export default ClassCard;
