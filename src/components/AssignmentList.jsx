import AssignmentCard from "./AssignmentCard";
import { isOverdue } from "../utils";

function byDueDate(a, b) {
  return a.dueDate.localeCompare(b.dueDate);
}

function AssignmentList({
  assignments,
  classes,
  onToggleComplete,
  onStatusChange,
  onDelete,
}) {
  const overdue = assignments.filter(isOverdue).sort(byDueDate);
  const upcoming = assignments
    .filter((a) => a.status !== "Complete" && !isOverdue(a))
    .sort(byDueDate);
  const completed = assignments
    .filter((a) => a.status === "Complete")
    .sort(byDueDate)
    .reverse();

  function findCourse(assignment) {
    return classes.find((cls) => cls.id === assignment.classId);
  }

  function renderGroup(list) {
    return (
      <div className="space-y-3">
        {list.map((assignment) => (
          <AssignmentCard
            key={assignment.id}
            assignment={assignment}
            course={findCourse(assignment)}
            onToggleComplete={() => onToggleComplete(assignment.id)}
            onStatusChange={(status) => onStatusChange(assignment.id, status)}
            onDelete={() => onDelete(assignment.id)}
          />
        ))}
      </div>
    );
  }

  if (assignments.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-dashed border-gray-300 p-8 text-center text-gray-500">
        <p className="text-3xl mb-2">📭</p>
        <p>Nothing here. Try changing the filters or add some schoolwork.</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {overdue.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-red-600 uppercase tracking-wide mb-2">
            Overdue ({overdue.length})
          </h3>
          {renderGroup(overdue)}
        </div>
      )}

      {upcoming.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">
            Upcoming ({upcoming.length})
          </h3>
          {renderGroup(upcoming)}
        </div>
      )}

      {completed.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-2">
            Completed ({completed.length})
          </h3>
          {renderGroup(completed)}
        </div>
      )}
    </div>
  );
}

export default AssignmentList;
