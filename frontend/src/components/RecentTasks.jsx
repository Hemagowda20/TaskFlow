import {
  CheckCircle2,
  Clock3,
  Circle,
} from "lucide-react";

import { Link } from "react-router-dom";

function RecentTasks({ tasks }) {
  const getStatusIcon = (status) => {
    if (status === "Completed") {
      return (
        <CheckCircle2
          size={18}
          className="text-green-600"
        />
      );
    }

    if (status === "In Progress") {
      return (
        <Clock3
          size={18}
          className="text-blue-600"
        />
      );
    }

    return (
      <Circle
        size={18}
        className="text-slate-400"
      />
    );
  };

  const getStatusStyle = (status) => {
    if (status === "Completed") {
      return "bg-green-50 text-green-700";
    }

    if (status === "In Progress") {
      return "bg-blue-50 text-blue-700";
    }

    return "bg-slate-100 text-slate-600";
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm">

      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 p-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">
            Recent Tasks
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Your latest tasks.
          </p>
        </div>

        <Link
          to="/tasks"
          className="text-sm font-medium text-slate-700 hover:text-slate-900 hover:underline"
        >
          View all
        </Link>
      </div>

      {/* Tasks */}
      <div className="divide-y divide-slate-100">

        {tasks.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-sm text-slate-500">
              No tasks yet.
            </p>

            <Link
              to="/tasks/create"
              className="mt-3 inline-block text-sm font-medium text-slate-900 hover:underline"
            >
              Create your first task
            </Link>
          </div>
        ) : (
          tasks.map((task) => (
            <div
              key={task._id}
              className="flex items-center justify-between gap-4 p-5"
            >
              <div className="flex min-w-0 items-center gap-3">

                <div className="shrink-0">
                  {getStatusIcon(task.status)}
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-900">
                    {task.title}
                  </p>

                  <p className="mt-1 truncate text-xs text-slate-500">
                    {task.dueDate
                      ? `Due ${new Date(
                          task.dueDate
                        ).toLocaleDateString()}`
                      : "No due date"}
                  </p>
                </div>

              </div>

              <span
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(
                  task.status
                )}`}
              >
                {task.status}
              </span>
            </div>
          ))
        )}

      </div>
    </div>
  );
}

export default RecentTasks;