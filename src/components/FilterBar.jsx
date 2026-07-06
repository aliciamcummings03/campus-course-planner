import { STATUS_OPTIONS } from "../utils";

function FilterBar({
  classes,
  classFilter,
  statusFilter,
  onClassChange,
  onStatusChange,
}) {
  const filtersActive = classFilter !== "all" || statusFilter !== "all";

  const selectStyle =
    "border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <select
        value={classFilter}
        onChange={(e) => onClassChange(e.target.value)}
        className={selectStyle}
      >
        <option value="all">All classes</option>
        {classes.map((cls) => (
          <option key={cls.id} value={cls.id}>
            {cls.name}
          </option>
        ))}
      </select>

      <select
        value={statusFilter}
        onChange={(e) => onStatusChange(e.target.value)}
        className={selectStyle}
      >
        <option value="all">All statuses</option>
        {STATUS_OPTIONS.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>

      {filtersActive && (
        <button
          onClick={() => {
            onClassChange("all");
            onStatusChange("all");
          }}
          className="text-sm text-indigo-600 hover:text-indigo-800 px-2 py-1"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}

export default FilterBar;
