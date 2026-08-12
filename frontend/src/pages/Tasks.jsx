import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Plus,
  CheckSquare,
  LoaderCircle,
} from "lucide-react";

import DeleteModal from "../components/DeleteModal";
import TaskCard from "../components/TaskCard";
import TaskFilters from "../components/TaskFilters";
import api from "../services/api";

function Tasks() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Delete state
  const [deleteTask, setDeleteTask] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Search / filter / sort state
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");
  const [sortBy, setSortBy] = useState("recent");

  // ==========================================
  // FETCH TASKS
  // ==========================================
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/tasks");

      console.log("Tasks API response:", response.data);

      // Support both:
      // { tasks: [...] }
      // and
      // [...]
      const receivedTasks = Array.isArray(response.data)
        ? response.data
        : response.data?.tasks;

      setTasks(
        Array.isArray(receivedTasks)
          ? receivedTasks
          : []
      );
    } catch (error) {
      console.error("Fetch tasks error:", error);

      setTasks([]);

      setError(
        error.response?.data?.message ||
          "Failed to load tasks"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ==========================================
  // CLEAR FILTERS
  // ==========================================
  const handleClearFilters = () => {
    setSearch("");
    setStatus("All");
    setPriority("All");
    setSortBy("recent");
  };

  // ==========================================
  // OPEN DELETE MODAL
  // ==========================================
  const handleDelete = (task) => {
    setDeleteTask(task);
  };

  // ==========================================
  // CONFIRM DELETE
  // ==========================================
  const confirmDelete = async () => {
    if (!deleteTask) {
      return;
    }

    try {
      setDeleteLoading(true);

      await api.delete(
        `/tasks/${deleteTask._id}`
      );

      setTasks((previousTasks) =>
        previousTasks.filter(
          (task) =>
            task._id !== deleteTask._id
        )
      );

      setDeleteTask(null);
    } catch (error) {
      console.error(
        "Delete task error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Failed to delete task"
      );
    } finally {
      setDeleteLoading(false);
    }
  };

  // ==========================================
  // EDIT TASK
  // ==========================================
  const handleEdit = (task) => {
    navigate(`/tasks/edit/${task._id}`, {
      state: {
        task,
      },
    });
  };

  // ==========================================
  // SEARCH + FILTER + SORT
  // ==========================================
  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    // -------------------------
    // SEARCH
    // -------------------------
    if (search.trim()) {
      const searchText =
        search.toLowerCase().trim();

      result = result.filter((task) => {
        const title =
          task.title?.toLowerCase() || "";

        const description =
          task.description?.toLowerCase() || "";

        return (
          title.includes(searchText) ||
          description.includes(searchText)
        );
      });
    }

    // -------------------------
    // STATUS FILTER
    // -------------------------
    if (status !== "All") {
      result = result.filter(
        (task) => task.status === status
      );
    }

    // -------------------------
    // PRIORITY FILTER
    // -------------------------
    if (priority !== "All") {
      result = result.filter(
        (task) => task.priority === priority
      );
    }

    // -------------------------
    // SORT
    // -------------------------
    result.sort((a, b) => {
      // Recently Created
      if (sortBy === "recent") {
        const dateA = a.createdAt
          ? new Date(a.createdAt).getTime()
          : 0;

        const dateB = b.createdAt
          ? new Date(b.createdAt).getTime()
          : 0;

        return dateB - dateA;
      }

      // Recently Updated
      if (sortBy === "updated") {
        const dateA = a.updatedAt
          ? new Date(a.updatedAt).getTime()
          : 0;

        const dateB = b.updatedAt
          ? new Date(b.updatedAt).getTime()
          : 0;

        return dateB - dateA;
      }

      // Due Date
      if (sortBy === "dueDate") {
        // No due dates go to the end
        if (!a.dueDate && !b.dueDate) {
          return 0;
        }

        if (!a.dueDate) {
          return 1;
        }

        if (!b.dueDate) {
          return -1;
        }

        return (
          new Date(a.dueDate).getTime() -
          new Date(b.dueDate).getTime()
        );
      }

      // Priority
      if (sortBy === "priority") {
        const priorityOrder = {
          High: 1,
          Medium: 2,
          Low: 3,
        };

        return (
          (priorityOrder[a.priority] || 99) -
          (priorityOrder[b.priority] || 99)
        );
      }

      return 0;
    });

    return result;
  }, [
    tasks,
    search,
    status,
    priority,
    sortBy,
  ]);

  // ==========================================
  // UI
  // ==========================================
  return (
    <div className="w-full">

      {/* ================================
          PAGE HEADER
      ================================= */}

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            My Tasks
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Create and manage your tasks.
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


      {/* ================================
          FILTERS
      ================================= */}

      <TaskFilters
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
        priority={priority}
        setPriority={setPriority}
        sortBy={sortBy}
        setSortBy={setSortBy}
        onClear={handleClearFilters}
      />


      {/* ================================
          ERROR
      ================================= */}

      {error && (
        <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}


      {/* ================================
          LOADING
      ================================= */}

      {loading && (
        <div className="flex min-h-64 items-center justify-center rounded-xl border border-slate-200 bg-white">

          <div className="flex items-center gap-3 text-slate-500">

            <LoaderCircle
              size={22}
              className="animate-spin"
            />

            <span>
              Loading tasks...
            </span>

          </div>

        </div>
      )}


      {/* ================================
          NO TASKS
      ================================= */}

      {!loading &&
        !error &&
        tasks.length === 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-10 shadow-sm">

            <div className="flex flex-col items-center justify-center text-center">

              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">

                <CheckSquare
                  size={26}
                  className="text-slate-500"
                />

              </div>

              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                No tasks yet
              </h3>

              <p className="mt-2 max-w-sm text-sm text-slate-500">
                Create your first task and start
                organizing your work.
              </p>

              <Link
                to="/tasks/create"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                <Plus size={17} />
                Create Task
              </Link>

            </div>

          </div>
        )}


      {/* ================================
          NO FILTER RESULTS
      ================================= */}

      {!loading &&
        !error &&
        tasks.length > 0 &&
        filteredTasks.length === 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-10 shadow-sm">

            <div className="text-center">

              <h3 className="text-lg font-semibold text-slate-900">
                No matching tasks
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Try changing your search or filters.
              </p>

              <button
                onClick={handleClearFilters}
                className="mt-4 text-sm font-medium text-slate-900 underline"
              >
                Clear filters
              </button>

            </div>

          </div>
        )}


      {/* ================================
          TASK COUNT
      ================================= */}

      {!loading &&
        !error &&
        filteredTasks.length > 0 && (
          <div className="mb-4 text-sm text-slate-500">

            Showing{" "}

            <span className="font-semibold text-slate-900">
              {filteredTasks.length}
            </span>

            {" "}

            {filteredTasks.length === 1
              ? "task"
              : "tasks"}

          </div>
        )}


      {/* ================================
          TASK CARDS
      ================================= */}

      {!loading &&
        !error &&
        filteredTasks.length > 0 && (

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

            {filteredTasks.map((task) => (

              <TaskCard
                key={task._id}
                task={task}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />

            ))}

          </div>

        )}


      {/* ================================
          DELETE MODAL
      ================================= */}

      <DeleteModal
        open={Boolean(deleteTask)}
        task={deleteTask}
        loading={deleteLoading}
        onConfirm={confirmDelete}
        onCancel={() => {
          if (!deleteLoading) {
            setDeleteTask(null);
          }
        }}
      />

    </div>
  );
}

export default Tasks;