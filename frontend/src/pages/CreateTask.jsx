import { useNavigate } from "react-router-dom";
import { useState } from "react";

import TaskForm from "../components/TaskForm";
import api from "../services/api";

function CreateTask() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCreateTask = async (taskData) => {
    try {
      setLoading(true);
      setError("");

      await api.post("/tasks", taskData);

      navigate("/tasks");
    } catch (error) {
      console.error("Create task error:", error);

      setError(
        error.response?.data?.message ||
          "Failed to create task"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl">

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900">
          Create Task
        </h2>

        <p className="mt-1 text-slate-500">
          Add a new task to your workspace.
        </p>
      </div>

      {error && (
        <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <TaskForm
        onSubmit={handleCreateTask}
        onCancel={() => navigate("/tasks")}
        loading={loading}
      />

    </div>
  );
}

export default CreateTask;