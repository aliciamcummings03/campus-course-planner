// Shared helpers and constants used across the assignment components.

export const STATUS_OPTIONS = ["Not Started", "In Progress", "Complete"];

export const TYPE_OPTIONS = ["Assignment", "Quiz", "Exam", "Project"];

export const GRADE_OPTIONS = ["A", "A-", "B+", "B", "B-", "C+", "C", "D", "F"];

// Due dates are stored as "YYYY-MM-DD" strings. Adding a time portion
// keeps new Date() from parsing them as UTC, which was shifting dates
// back a day for me before I figured that out.
export function daysUntil(dateString) {
  const due = new Date(dateString + "T00:00:00");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((due - today) / (1000 * 60 * 60 * 24));
}

export function formatDueDate(dateString) {
  const date = new Date(dateString + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export function isOverdue(assignment) {
  return assignment.status !== "Complete" && daysUntil(assignment.dueDate) < 0;
}
