import { CheckCircle2 } from "lucide-react";

function CompletionProgress({
  completed,
  total,
}) {
  const percentage =
    total === 0
      ? 0
      : Math.round((completed / total) * 100);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">
            Completion Progress
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Track how many tasks you've completed.
          </p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-50 text-green-600">
          <CheckCircle2 size={21} />
        </div>
      </div>

      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm text-slate-500">
            {completed} of {total} tasks completed
          </span>

          <span className="text-sm font-semibold text-slate-900">
            {percentage}%
          </span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-slate-900 transition-all duration-500"
            style={{
              width: `${percentage}%`,
            }}
          />
        </div>
      </div>

    </div>
  );
}

export default CompletionProgress;