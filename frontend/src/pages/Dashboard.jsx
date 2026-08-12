import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import api from "../services/api";

import StatCard from "../components/StatCard";
import CompletionProgress from "../components/CompletionProgress";
import RecentTasks from "../components/RecentTasks";

function Dashboard() {
  const { user } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch tasks
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/tasks");

      setTasks(response.data.tasks || []);
    } catch (error) {
      console.error(
        "Dashboard tasks error:",
        error
      );

      setError(
        error.response?.data?.message ||
          "Failed to load dashboard data"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Calculate statistics
  const stats = useMemo(() => {
    const total = tasks.length;

    const pending = tasks.filter(
      (task) => task.status === "Todo"
    ).length;

    const inProgress = tasks.filter(
      (task) => task.status === "In Progress"
    ).length;

    const completed = tasks.filter(
      (task) => task.status === "Completed"
    ).length;

    const highPriority = tasks.filter(
      (task) => task.priority === "High"
    ).length;

    return {
      total,
      pending,
      inProgress,
      completed,
      highPriority,
    };
  }, [tasks]);

  // Recent tasks
  const recentTasks = useMemo(() => {
    return [...tasks]
      .sort(
        (a, b) =>
          new Date(b.createdAt) -
          new Date(a.createdAt)
      )
      .slice(0, 5);
  }, [tasks]);

  return (
    <div>

      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Welcome back,{" "}
            {user?.name?.split(" ")[0] || "User"} 👋
          </h2>

          <p className="mt-1 text-slate-500">
            Here's what's happening with your tasks today.
          </p>
        </div>

        <Link
          to="/tasks/create"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
        >
          <Plus size={18} />
          Create Task
        </Link>

      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 flex items-center gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          <AlertCircle size={18} />

          <span>{error}</span>
        </div>
      )}

      {/* Loading */}
      {loading ? (
        <div className="flex min-h-64 items-center justify-center rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center gap-3 text-slate-500">
            <LoaderCircle
              size={22}
              className="animate-spin"
            />

            <span>
              Loading dashboard...
            </span>
          </div>
        </div>
      ) : (
        <>
          {/* Statistics */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

            <StatCard
              title="Total Tasks"
              value={stats.total}
              type="total"
            />

            <StatCard
              title="Pending"
              value={stats.pending}
              type="pending"
            />

            <StatCard
              title="In Progress"
              value={stats.inProgress}
              type="progress"
            />

            <StatCard
              title="Completed"
              value={stats.completed}
              type="completed"
            />

          </div>

          {/* High priority */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">

            <StatCard
              title="High Priority"
              value={stats.highPriority}
              type="high"
            />

          </div>

          {/* Progress */}
          <div className="mt-6">
            <CompletionProgress
              completed={stats.completed}
              total={stats.total}
            />
          </div>

          {/* Recent tasks */}
          <div className="mt-6">
            <RecentTasks tasks={recentTasks} />
          </div>
        </>
      )}

    </div>
  );
}

export default Dashboard;