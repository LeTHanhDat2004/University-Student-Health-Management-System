import { useAuth } from "../hooks/useAuth";
import NotificationDropdown from "./NotificationDropdown";

export default function Topbar() {
  const { user, logout } = useAuth();

  return (
    <header className="h-16 bg-white shadow flex items-center justify-between px-6 fixed top-0 left-64 right-0 z-40">
      <h1 className="text-2xl font-semibold text-blue-700">🎓 Student Dashboard</h1>

      <div className="flex items-center gap-6">

        <NotificationDropdown />


        <div className="text-right">
          <p className="text-sm font-semibold">
            {user?.profile?.full_name || "Sinh viên"}
          </p>
          <p className="text-xs text-gray-500">{user?.email}</p>
        </div>

        <button
          onClick={logout}
          className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-600"
        >
          Đăng xuất
        </button>
      </div>
    </header>
  );
}
