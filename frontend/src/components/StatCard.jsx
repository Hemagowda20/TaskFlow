import {
  CheckSquare,
  Clock,
  ListTodo,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const icons = {
  total: ListTodo,
  pending: Clock,
  progress: CheckSquare,
  completed: CheckCircle2,
  high: AlertCircle,
};

function StatCard({ title, value, type }) {
  const Icon = icons[type] || ListTodo;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        
        <div>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <p className="mt-2 text-3xl font-bold text-slate-900">
            {value}
          </p>
        </div>

        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
          <Icon size={22} />
        </div>

      </div>
    </div>
  );
}

export default StatCard;