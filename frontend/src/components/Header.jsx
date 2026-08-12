import {
  Menu,
  Search,
  Bell,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Header({ onMenuClick, title }) {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
      
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
        >
          <Menu size={22} />
        </button>

        <h1 className="text-lg font-semibold text-slate-900 sm:text-xl">
          {title}
        </h1>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2 sm:gap-4">

        {/* Search */}
        <button className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
          <Search size={20} />
        </button>

        {/* Notification */}
        <button className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100">
          <Bell size={20} />

          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
        </button>

        {/* User */}
        <div className="hidden items-center gap-2 sm:flex">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-200 font-semibold text-slate-700">
            {user?.name?.charAt(0)?.toUpperCase() || "U"}
          </div>

          <span className="max-w-32 truncate text-sm font-medium text-slate-700">
            {user?.name || "User"}
          </span>
        </div>

      </div>
    </header>
  );
}

export default Header;