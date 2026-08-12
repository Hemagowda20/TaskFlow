import {
  Search,
  SlidersHorizontal,
} from "lucide-react";

function TaskFilters({
  search,
  setSearch,
  status,
  setStatus,
  priority,
  setPriority,
  sortBy,
  setSortBy,
  onClear,
}) {
  const hasFilters =
    search ||
    status !== "All" ||
    priority !== "All";

  return (
    <div className="mb-6 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">

      {/* Search */}
      <div className="relative">

        <Search
          size={19}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          type="text"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          placeholder="Search tasks by title or description..."
          className="w-full rounded-lg border border-slate-300 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-slate-900 focus:ring-1 focus:ring-slate-900"
        />

      </div>

      {/* Filters */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">

        {/* Status */}
        <div>
          <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-slate-500">
            Status
          </label>

          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value)
            }
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900"
          >
            <option value="All">All</option>
            <option value="Todo">Todo</option>
            <option value="In Progress">
              In Progress
            </option>
            <option value="Completed">
              Completed
            </option>
          </select>
        </div>

        {/* Priority */}
        <div>
          <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-slate-500">
            Priority
          </label>

          <select
            value={priority}
            onChange={(e) =>
              setPriority(e.target.value)
            }
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900"
          >
            <option value="All">All</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        {/* Sort */}
        <div>
          <label className="mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-slate-500">
            <SlidersHorizontal size={14} />
            Sort
          </label>

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value)
            }
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900"
          >
            <option value="recent">
              Recently Created
            </option>

            <option value="updated">
              Recently Updated
            </option>

            <option value="dueDate">
              Due Date
            </option>

            <option value="priority">
              Priority
            </option>
          </select>
        </div>

      </div>

      {/* Clear filters */}
      {hasFilters && (
        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={onClear}
            className="text-sm font-medium text-slate-600 hover:text-slate-900 hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}

    </div>
  );
}

export default TaskFilters;