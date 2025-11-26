
import { useAuth } from "../../hooks/useAuth";

export default function TopbarStaff() {
  const { user, logout } = useAuth();

  return (
    <header className="h-16 bg-white shadow flex items-center justify-between px-6 fixed top-0 left-64 right-0 z-40">
      <h1 className="text-2xl font-semibold text-green-700">🩺 Bảng điều khiển</h1>

      <div className="flex items-center gap-6">
        <div className="text-right">
          <p className="text-sm font-semibold">
            {user?.profile?.full_name || "Nhân viên y tế"}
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
