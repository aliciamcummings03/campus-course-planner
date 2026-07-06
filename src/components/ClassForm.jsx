import { useState } from "react";
import { GRADE_OPTIONS } from "../utils";

const emptyForm = {
  name: "",
  code: "",
  professor: "",
  credits: 3,
  schedule: "",
  location: "",
  grade: "",
};

// Used for both adding a new class and editing an existing one.
// If initialData is passed in, the form starts filled out.
function ClassForm({ initialData, onSave, onCancel }) {
  const [form, setForm] = useState(initialData || emptyForm);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim()) return;
    onSave({ ...form, credits: Number(form.credits) || 0 });
  }

  const inputStyle =
    "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500";

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl border border-gray-200 p-4 space-y-3"
    >
      <h3 className="font-semibold text-gray-900">
        {initialData ? "Edit Class" : "Add a Class"}
      </h3>

      <div className="grid sm:grid-cols-2 gap-3">
        <div className="sm:col-span-2">
          <label className="block text-sm text-gray-600 mb-1">
            Course name *
          </label>
          <input
            className={inputStyle}
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Intro to Software Development"
            required
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">
            Course code
          </label>
          <input
            className={inputStyle}
            name="code"
            value={form.code}
            onChange={handleChange}
            placeholder="SDEV 120"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">Professor</label>
          <input
            className={inputStyle}
            name="professor"
            value={form.professor}
            onChange={handleChange}
            placeholder="Prof. Smith"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">
            Credit hours
          </label>
          <input
            className={inputStyle}
            name="credits"
            type="number"
            min="0"
            max="6"
            value={form.credits}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">
            Current grade
          </label>
          <select
            className={inputStyle}
            name="grade"
            value={form.grade}
            onChange={handleChange}
          >
            <option value="">No grade yet</option>
            {GRADE_OPTIONS.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">Schedule</label>
          <input
            className={inputStyle}
            name="schedule"
            value={form.schedule}
            onChange={handleChange}
            placeholder="Mon/Wed 10:00-11:15 AM"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">Location</label>
          <input
            className={inputStyle}
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="Tech Building 214"
          />
        </div>
      </div>

      <div className="flex gap-2 pt-1">
        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg"
        >
          {initialData ? "Save Changes" : "Add Class"}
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

export default ClassForm;
