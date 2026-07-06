import { daysUntil } from "../utils";

function StatsCards({ classes, assignments }) {
  const totalCredits = classes.reduce(
    (sum, cls) => sum + Number(cls.credits || 0),
    0
  );

  const completedCount = assignments.filter(
    (a) => a.status === "Complete"
  ).length;

  const dueThisWeek = assignments.filter((a) => {
    if (a.status === "Complete") return false;
    const days = daysUntil(a.dueDate);
    return days >= 0 && days <= 7;
  }).length;

  const stats = [
    { label: "Active Classes", value: classes.length, icon: "📚" },
    { label: "Credit Hours", value: totalCredits, icon: "🎯" },
    { label: "Due This Week", value: dueThisWeek, icon: "⏰" },
    {
      label: "Completed",
      value: `${completedCount}/${assignments.length}`,
      icon: "✅",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-3"
        >
          <span className="text-2xl">{stat.icon}</span>
          <div>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm text-gray-500">{stat.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default StatsCards;
