import {
  Calendar,
  Edit,
  Trash2,
  CheckCircle2,
  Clock3,
  Circle,
} from "lucide-react";

function TaskCard({ task, onDelete, onEdit }) {
  const getStatusIcon = () => {
    if (task.status === "Completed") {
      return <CheckCircle2 size={17} />;
    }

    if (task.status === "In Progress") {
      return <Clock3 size={17} />;
    }

    return <Circle size={17} />;
  };

  const getStatusStyle = () => {
    if (task.status === "Completed") {
      return "bg-green-50 text-green-700 border-green-200";
    }

    if (task.status === "In Progress") {
      return "bg-blue-50 text-blue-700 border-blue-200";
    }

    return "bg-slate-50 text-slate-600 border-slate-200";
  };

  const getPriorityStyle = () => {
    if (task.priority === "High") {
      return "bg-red-50 text-red-700 border-red-200";
    }

    if (task.priority === "Medium") {
      return "bg-yellow-50 text-yellow-700 border-yellow-200";
    }

    return "bg-green-50 text-green-700 border-green-200";
  };

  const formattedDate = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString()
    : "No due date";

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md sm:p-5">

      {/* Top section */}
      <div className="flex items-start justify-between gap-4">

        <div className="min-w-0">
          <h3 className="break-words text-lg font-semibold text-slate-900">
            {task.title}
          </h3>

          {task.description && (
            <p className="mt-2 break-words text-sm leading-6 text-slate-500">
              {task.description}
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1">

          <button
            type="button"
            onClick={() => onEdit(task)}
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            title="Edit task"
          >
            <Edit size={18} />
          </button>

          <button
            type="button"
            onClick={() => onDelete(task)}
            className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
            title="Delete task"
          >
            <Trash2 size={18} />
          </button>

        </div>
      </div>

      {/* Status and priority */}
      <div className="mt-5 flex flex-wrap items-center gap-2">

        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${getStatusStyle()}`}
        >
          {getStatusIcon()}
          {task.status}
        </span>

        <span
          className={`rounded-full border px-3 py-1 text-xs font-medium ${getPriorityStyle()}`}
        >
          {task.priority} Priority
        </span>

      </div>

      {/* Due date */}
      <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 text-sm text-slate-500">
        <Calendar size={16} />

        <span>
          Due: {formattedDate}
        </span>
      </div>

    </div>
  );
}

export default TaskCard;