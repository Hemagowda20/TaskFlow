import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

import TaskForm from "../components/TaskForm";
import api from "../services/api";

function EditTask() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [task, setTask] = useState(
    location.state?.task || null
  );

  const [loading, setLoading] = useState(!task);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Fetch task if it wasn't passed through navigation
  useEffect(() => {
    if (task) {
      return;
    }

    const fetchTask = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/tasks/${id}`);

        setTask(response.data.task);
      } catch (error) {
        console.error("Fetch task error:", error);

        setError(
          error.response?.data?.message ||
            "Failed to load task"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTask();
  }, [id, task]);

  // Update task
  const handleUpdateTask = async (taskData) => {
    try {
      setSaving(true);
      setError("");

      await api.put(`/tasks/${id}`, taskData);

      navigate("/tasks");
    } catch (error) {
      console.error("Update task error:", error);

      setError(
        error.response?.data?.message ||
          "Failed to update task"
      );
    } finally {
      setSaving(false);
    }
  };

  // Loading
  if (loading) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <p className="text-slate-500">
          Loading task...
        </p>
      </div>
    );
  }

  // Error / task not found
  if (!task) {
    return (
      <div className="mx-auto max-w-3xl">
        <div className="rounded-xl border border-red-200 bg-red-50 p-6">
          <h2 className="font-semibold text-red-700">
            Task not found
          </h2>

          <p className="mt-1 text-sm text-red-600">
            {error || "The requested task could not be found."}
          </p>

          <button
            onClick={() => navigate("/tasks")}
            className="mt-4 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white"
          >
            Back to Tasks
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900">
          Edit Task
        </h2>

        <p className="mt-1 text-slate-500">
          Update your task details.
        </p>
      </div>

      {error && (
        <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <TaskForm
        initialData={task}
        onSubmit={handleUpdateTask}
        onCancel={() => navigate("/tasks")}
        loading={saving}
      />

    </div>
  );
}

export default EditTask;