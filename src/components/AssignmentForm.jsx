import { useState } from "react";
import { STATUS_OPTIONS, TYPE_OPTIONS } from "../utils";

// defaults the due date to a week from today
function defaultDueDate() {
  const date = new Date();
  date.setDate(date.getDate() + 7);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function AssignmentForm({ classes, onSave, onCancel }) {
  const [form, setForm] = useState({
    title: "",
    classId: classes.length > 0 ? classes[0].id : "",
    type: "Assignment",
    dueDate: defaultDueDate(),
    status: "Not Started",
    notes: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.classId || !form.dueDate) return;
    onSave(form);
  }

  const inputStyle =
    "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500";

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl border border-gray-200 p-4 space-y-3"
    >
      <h3 className="font-semibold text-gray-900">Add Schoolwork</h3>

      <div className="grid sm:grid-cols-2 gap-3">
        <div className="sm:col-span-2">
          <label className="block text-sm text-gray-600 mb-1">Title *</label>
          <input
            className={inputStyle}
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Chapter 5 homework"
            required
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">Class *</label>
          <select
            className={inputStyle}
            name="classId"
            value={form.classId}
            onChange={handleChange}
            required
          >
            {classes.map((cls) => (
              <option key={cls.id} value={cls.id}>
                {cls.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">Type</label>
          <select
            className={inputStyle}
            name="type"
            value={form.type}
            onChange={handleChange}
          >
            {TYPE_OPTIONS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">
            Due date *
          </label>
          <input
            className={inputStyle}
            name="dueDate"
            type="date"
            value={form.dueDate}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">Status</label>
          <select
            className={inputStyle}
            name="status"
            value={form.status}
            onChange={handleChange}
          >
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="block text-sm text-gray-600 mb-1">
            Notes (optional)
          </label>
          <input
            className={inputStyle}
            name="notes"
            value={form.notes}
            onChange={handleChange}
            placeholder="Page numbers, requirements, reminders..."
          />
        </div>
      </div>

      <div className="flex gap-2 pt-1">
        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg"
        >
          Add
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="text-sm text-gray-600 hover:text-gray-900 px-4 py-2"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default AssignmentForm;
