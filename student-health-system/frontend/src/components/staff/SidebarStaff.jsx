
import { NavLink } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

export default function SidebarStaff() {
  const { logout, user } = useAuth();

  const menuItems = [
    { name: "📊 Bảng điều khiển", path: "/staff/dashboard" },
    { name: "📅 Quản lý lịch khám", path: "/staff/appointments" },
    { name: "🩺 Hồ sơ y tế", path: "/staff/medical-records" },
    { name: "💉 Tiêm chủng", path: "/staff/vaccinations" },
    { name: "⚠️ Cảnh báo", path: "/staff/alerts" },
    { name: "📈 Báo cáo", path: "/staff/reports" },
    { name: "💬 Tư vấn", path: "/staff/chat" },
  ];

  return (
    <div className="h-screen w-64 bg-green-700 text-white flex flex-col fixed left-0 top-0">
      <div className="px-6 py-4 border-b border-green-500">
        <h1 className="text-2xl font-bold">🏥 Staff Panel</h1>
        <p className="text-sm text-green-200 mt-1">{user?.email}</p>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `block px-4 py-2 rounded-lg transition ${
                isActive
                  ? "bg-green-500 text-white font-semibold"
                  : "text-green-100 hover:bg-green-600"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="px-4 py-4 border-t border-green-500">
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
