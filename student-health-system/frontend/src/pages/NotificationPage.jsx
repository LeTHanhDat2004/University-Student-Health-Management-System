import { useEffect, useState } from "react";
import { getNotifications, markNotificationRead } from "../services/notificationApi";

export default function NotificationPage() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      const res = await getNotifications();
      setNotifications(res.data);
    } catch (err) {
      console.error("❌ Không thể tải thông báo:", err);
    } finally {
      setLoading(false);
    }
  };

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

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h1 className="text-2xl font-bold mb-6">🔔 Thông báo của bạn</h1>

      {loading ? (
        <p className="text-gray-500">⏳ Đang tải thông báo...</p>
      ) : notifications.length === 0 ? (
        <p className="text-gray-500">📭 Không có thông báo nào.</p>
      ) : (
        <ul className="divide-y divide-gray-200">
          {notifications.map((n) => (
            <li
              key={n.id}
              className={`p-4 flex justify-between items-center transition ${
                !n.is_read ? "bg-blue-50" : "bg-white"
              }`}
            >
              <div>
                <p className="text-sm text-gray-800">{n.message}</p>
                <p className="text-xs text-gray-500 mt-1">
                  🕐 {new Date(n.createdAt).toLocaleString()}
                </p>
              </div>
              {!n.is_read && (
                <button
                  onClick={() => handleMarkAsRead(n.id)}
                  className="text-xs bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                >
                  Đánh dấu đã đọc
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
