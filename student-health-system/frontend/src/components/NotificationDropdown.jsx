import { useEffect, useState, useRef } from "react";
import { getNotifications, markNotificationRead } from "../services/notificationApi";

export default function NotificationDropdown() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await getNotifications();
        setNotifications(res.data);
      } catch (err) {
        console.error("❌ Không thể tải thông báo:", err);
      }
    };
    fetchNotifications();
  }, []);

  const unreadCount = notifications.filter((n) => !n.is_read).length;

  const handleMarkAsRead = async (id) => {
    try {
      await markNotificationRead(id);
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, is_read: true } : n))
      );
    } catch (err) {
      console.error("❌ Không thể đánh dấu đã đọc:", err);
    }
  };


  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>

      <button onClick={() => setOpen(!open)} className="relative focus:outline-none">
        <span className="text-2xl">🔔</span>
        {unreadCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full px-2">
            {unreadCount}
          </span>
        )}
      </button>


      {open && (
        <div className="absolute right-0 mt-3 w-80 bg-white border shadow-lg rounded-lg z-50">
          <div className="p-3 border-b bg-blue-50 rounded-t-lg">
            <h3 className="text-lg font-semibold">🔔 Thông báo</h3>
          </div>

          {notifications.length === 0 ? (
            <div className="p-4 text-gray-500 text-center">📭 Không có thông báo nào.</div>
          ) : (
            <ul className="max-h-80 overflow-y-auto divide-y">
              {notifications.map((n) => (
                <li
                  key={n.id}
                  className={`p-3 hover:bg-gray-100 transition ${
                    !n.is_read ? "bg-blue-50" : ""
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <p className="text-sm text-gray-800">{n.message}</p>
                    {!n.is_read && (
                      <button
                        onClick={() => handleMarkAsRead(n.id)}
                        className="text-xs bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700"
                      >
                        Đã đọc
                      </button>
                    )}
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    🕐 {new Date(n.createdAt).toLocaleString()}
                  </p>
                </li>
              ))}
              <div className="p-3 text-center">
  <a
    href="/notifications"
    className="text-sm text-blue-600 hover:underline font-semibold"
  >
    📜 Xem tất cả thông báo
  </a>
</div>

            </ul>
          )}
        </div>
      )}
    </div>
  );
}
