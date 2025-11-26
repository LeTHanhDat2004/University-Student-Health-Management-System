import { NavLink } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Sidebar() {
  const { logout, user } = useAuth();

  const menuItems = [
    { name: "📊 Bảng điều khiển", path: "/" },
    { name: "🧑‍🎓 Hồ sơ cá nhân", path: "/profile" },
    { name: "📑 Khai báo y tế", path: "/health-declaration" },
    { name: "📅 Lịch khám", path: "/appointments" },
    { name: "💉 Tiêm chủng", path: "/vaccinations" },
    { name: "🩺 Hồ sơ khám bệnh", path: "/medical-records" },
    { name: "🔔 Thông báo", path: "/notifications" },
    { name: "🔔 Tin nhắn", path: "/chat" },


  ];

  return (
    <div className="h-screen w-64 bg-blue-700 text-white flex flex-col fixed left-0 top-0">
      <div className="px-6 py-4 border-b border-blue-500">
        <h1 className="text-2xl font-bold">🏥 Health System</h1>
        <p className="text-sm text-blue-200 mt-1">{user?.email}</p>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `block px-4 py-2 rounded-lg transition ${
                isActive
                  ? "bg-blue-500 text-white font-semibold"
                  : "text-blue-100 hover:bg-blue-600"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="px-4 py-4 border-t border-blue-500">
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
