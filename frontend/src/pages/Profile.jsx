import { useState } from "react";
import { Save, User, Mail } from "lucide-react";

import { useAuth } from "../context/AuthContext";
import api from "../services/api";

function Profile() {
  const { user, setUser } = useAuth();

  const [name, setName] = useState(user?.name || "");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!name.trim()) {
      setError("Name cannot be empty.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.put("/auth/profile", {
        name: name.trim(),
      });

      setUser(response.data.user);

      setMessage("Profile updated successfully.");
    } catch (error) {
      console.error("Profile update error:", error);

      setError(
        error.response?.data?.message ||
          "Failed to update profile."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl">

      {/* Page heading */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900">
          Profile
        </h2>

        <p className="mt-1 text-slate-500">
          Manage your account information.
        </p>
      </div>

      {/* Profile card */}
      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">

        {/* Profile header */}
        <div className="border-b border-slate-200 p-6">
          <div className="flex items-center gap-4">

            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-900 text-xl font-bold text-white">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                {user?.name || "User"}
              </h3>

              <p className="text-sm text-slate-500">
                {user?.email}
              </p>
            </div>

          </div>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="p-6"
        >

          {/* Success */}
          {message && (
            <div className="mb-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              {message}
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Name */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Full Name
            </label>

            <div className="relative">
              <User
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                className="w-full rounded-lg border border-slate-300 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-slate-900 focus:ring-1 focus:ring-slate-900"
                placeholder="Enter your name"
              />
            </div>
          </div>

          {/* Email */}
          <div className="mt-5">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Email
            </label>

            <div className="relative">
              <Mail
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="email"
                value={user?.email || ""}
                disabled
                className="w-full cursor-not-allowed rounded-lg border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-500"
              />
            </div>

            <p className="mt-2 text-xs text-slate-400">
              Email cannot be changed.
            </p>
          </div>

          {/* Account created */}
          <div className="mt-5">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Account Created
            </label>

            <p className="rounded-lg bg-slate-50 px-4 py-3 text-sm text-slate-600">
              {user?.createdAt
                ? new Date(
                    user.createdAt
                  ).toLocaleDateString()
                : "Not available"}
            </p>
          </div>

          {/* Save */}
          <div className="mt-6 flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Save size={17} />

              {loading
                ? "Saving..."
                : "Save Changes"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default Profile;