// Figures out the current term from the month so I don't have to
// update the header every semester.
function getCurrentTerm() {
  const now = new Date();
  const month = now.getMonth(); // 0 = January
  const year = now.getFullYear();
  if (month < 5) return `Spring ${year}`;
  if (month < 8) return `Summer ${year}`;
  return `Fall ${year}`;
}

function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-3xl" role="img" aria-label="graduation cap">
            🎓
          </span>
          <div>
            <h1 className="text-xl font-bold text-gray-900">
              Campus Course Planner
            </h1>
            <p className="text-sm text-gray-500">
              Keep your classes and schoolwork in one place
            </p>
          </div>
        </div>
        <span className="hidden sm:inline-block bg-indigo-50 text-indigo-700 text-sm font-medium px-3 py-1 rounded-full">
          {getCurrentTerm()}
        </span>
      </div>
    </header>
  );
}

export default Header;
