import { NavLink } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

export default function SidebarFamily() {
  const { logout, user } = useAuth();

  const menuItems = [
    { name: "📊 Tổng quan", path: "/family/dashboard" },
    { name: "🩺 Hồ sơ y tế", path: "/family/medical-records" },
    { name: "💉 Tiêm chủng", path: "/family/vaccinations" },
    { name: "📅 Lịch khám", path: "/family/appointments" },
    { name: "🔔 Thông báo", path: "/family/notifications" },
  ];

  return (
    <div className="h-screen w-64 bg-purple-700 text-white flex flex-col fixed left-0 top-0">
      <div className="px-6 py-4 border-b border-purple-500">
        <h1 className="text-2xl font-bold">👨‍👩‍👦 Family Portal</h1>
        <p className="text-sm text-purple-200 mt-1">{user?.email}</p>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `block px-4 py-2 rounded-lg transition ${
                isActive
                  ? "bg-purple-500 text-white font-semibold"
                  : "text-purple-100 hover:bg-purple-600"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="px-4 py-4 border-t border-purple-500">
        <button
          onClick={logout}
          className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded-lg transition"
        >
          🔓 Đăng xuất
        </button>
      </div>
    </div>
  );
}
