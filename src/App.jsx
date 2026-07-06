import { useState, useEffect } from "react";
import Header from "./components/Header";
import StatsCards from "./components/StatsCards";
import ClassForm from "./components/ClassForm";
import ClassCard from "./components/ClassCard";
import AssignmentForm from "./components/AssignmentForm";
import AssignmentList from "./components/AssignmentList";
import FilterBar from "./components/FilterBar";
import { sampleClasses, sampleAssignments } from "./data/sampleData";

const STORAGE_KEY = "campus-course-planner";

// Load whatever was saved last time. If nothing is saved yet (first
// visit), fall back to the sample data so the app isn't empty.
function loadSavedData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (err) {
    console.error("Couldn't read saved data:", err);
  }
  return null;
}

function App() {
  const [classes, setClasses] = useState(() => {
    const saved = loadSavedData();
    return saved ? saved.classes : sampleClasses;
  });
  const [assignments, setAssignments] = useState(() => {
    const saved = loadSavedData();
    return saved ? saved.assignments : sampleAssignments;
  });

  const [showClassForm, setShowClassForm] = useState(false);
  const [editingClass, setEditingClass] = useState(null);
  const [showAssignmentForm, setShowAssignmentForm] = useState(false);
  const [classFilter, setClassFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  // save everything whenever something changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ classes, assignments }));
  }, [classes, assignments]);

  // ----- class handlers -----

  function handleSaveClass(data) {
    if (editingClass) {
      setClasses(
        classes.map((cls) =>
          cls.id === editingClass.id ? { ...cls, ...data } : cls
        )
      );
    } else {
      setClasses([...classes, { ...data, id: crypto.randomUUID() }]);
    }
    setEditingClass(null);
    setShowClassForm(false);
  }

  function handleEditClass(cls) {
    setEditingClass(cls);
    setShowClassForm(true);
  }

  function handleDeleteClass(id) {
    const cls = classes.find((c) => c.id === id);
    const ok = window.confirm(
      `Delete ${cls.name}? Its assignments will be removed too.`
    );
    if (!ok) return;
    setClasses(classes.filter((c) => c.id !== id));
    setAssignments(assignments.filter((a) => a.classId !== id));
    if (classFilter === id) setClassFilter("all");
  }

  function handleGradeChange(id, grade) {
    setClasses(classes.map((c) => (c.id === id ? { ...c, grade } : c)));
  }

  // ----- assignment handlers -----

  function handleAddAssignment(data) {
    setAssignments([...assignments, { ...data, id: crypto.randomUUID() }]);
    setShowAssignmentForm(false);
  }

  function handleStatusChange(id, status) {
    setAssignments(assignments.map((a) => (a.id === id ? { ...a, status } : a)));
  }

  function handleToggleComplete(id) {
    setAssignments(
      assignments.map((a) => {
        if (a.id !== id) return a;
        return {
          ...a,
          status: a.status === "Complete" ? "Not Started" : "Complete",
        };
      })
    );
  }

  function handleDeleteAssignment(id) {
    setAssignments(assignments.filter((a) => a.id !== id));
  }

  function handleResetData() {
    const ok = window.confirm(
      "Reset everything back to the sample data? Your changes will be lost."
    );
    if (!ok) return;
    setClasses(sampleClasses);
    setAssignments(sampleAssignments);
    setClassFilter("all");
    setStatusFilter("all");
  }

  const visibleAssignments = assignments.filter(
    (a) =>
      (classFilter === "all" || a.classId === classFilter) &&
      (statusFilter === "all" || a.status === statusFilter)
  );

  // count of not-yet-complete assignments per class, shown on the class cards
  function openCountFor(classId) {
    return assignments.filter(
      (a) => a.classId === classId && a.status !== "Complete"
    ).length;
  }

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <Header />

      <main className="max-w-6xl mx-auto px-4 py-6 space-y-8">
        <StatsCards classes={classes} assignments={assignments} />

        <div className="grid gap-8 lg:grid-cols-5 items-start">
          {/* classes column */}
          <section className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">My Classes</h2>
              {!showClassForm && (
                <button
                  onClick={() => setShowClassForm(true)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-3 py-1.5 rounded-lg"
                >
                  + Add Class
                </button>
              )}
            </div>

            {showClassForm && (
              <ClassForm
                key={editingClass ? editingClass.id : "new"}
                initialData={editingClass}
                onSave={handleSaveClass}
                onCancel={() => {
                  setShowClassForm(false);
                  setEditingClass(null);
                }}
              />
            )}

            {classes.length === 0 ? (
              <div className="bg-white rounded-xl border border-dashed border-gray-300 p-8 text-center text-gray-500">
                <p className="text-3xl mb-2">🏫</p>
                <p>No classes yet. Add your first one to get started.</p>
              </div>
            ) : (
              classes.map((cls) => (
                <ClassCard
                  key={cls.id}
                  course={cls}
                  openCount={openCountFor(cls.id)}
                  onEdit={() => handleEditClass(cls)}
                  onDelete={() => handleDeleteClass(cls.id)}
                  onGradeChange={(grade) => handleGradeChange(cls.id, grade)}
                />
              ))
            )}
          </section>

          {/* assignments column */}
          <section className="lg:col-span-3 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Schoolwork</h2>
              {!showAssignmentForm && (
                <button
                  onClick={() => setShowAssignmentForm(true)}
                  disabled={classes.length === 0}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-3 py-1.5 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed"
                  title={
                    classes.length === 0 ? "Add a class first" : undefined
                  }
                >
                  + Add Assignment
                </button>
              )}
            </div>

            {showAssignmentForm && (
              <AssignmentForm
                classes={classes}
                onSave={handleAddAssignment}
                onCancel={() => setShowAssignmentForm(false)}
              />
            )}

            <FilterBar
              classes={classes}
              classFilter={classFilter}
              statusFilter={statusFilter}
              onClassChange={setClassFilter}
              onStatusChange={setStatusFilter}
            />

            <AssignmentList
              assignments={visibleAssignments}
              classes={classes}
              onToggleComplete={handleToggleComplete}
              onStatusChange={handleStatusChange}
              onDelete={handleDeleteAssignment}
            />
          </section>
        </div>
      </main>

      <footer className="max-w-6xl mx-auto px-4 pb-8 text-center text-sm text-gray-400">
        <p>
          Everything is saved in your browser — no account needed.{" "}
          <button
            onClick={handleResetData}
            className="text-indigo-400 hover:text-indigo-600 underline"
          >
            Reset sample data
          </button>
        </p>
      </footer>
    </div>
  );
}

export default App;
