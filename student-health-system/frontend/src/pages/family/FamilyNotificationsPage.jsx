import React, { useEffect, useState } from "react";
import { getFamilyNotifications } from "../../services/familyApi";

export default function FamilyNotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await getFamilyNotifications();
        setNotifications(res.data);
      } catch (err) {
        console.error("❌ Lỗi tải thông báo:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchNotifications();
  }, []);

  const filtered = notifications.filter((n) =>
    n.message.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p className="text-center mt-10">⏳ Đang tải thông báo...</p>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">🔔 Thông báo y tế khẩn cấp</h1>


      <div className="mb-6 flex justify-between items-center">
        <input
          type="text"
          placeholder="🔎 Tìm theo nội dung thông báo..."
          className="border border-gray-300 rounded-lg px-4 py-2 w-full max-w-md focus:outline-none focus:ring-2 focus:ring-green-500"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>


      {filtered.length === 0 ? (
        <p className="text-gray-500 text-lg">📭 Không có thông báo nào phù hợp.</p>
      ) : (
        <div className="bg-white shadow-md rounded-xl overflow-hidden">
          <table className="min-w-full">
            <thead>
              <tr className="bg-green-600 text-white text-left">
                <th className="py-3 px-4">📩 Nội dung</th>
                <th className="py-3 px-4">📅 Thời gian</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((n) => (
                <tr
                  key={n.id}
                  className="border-b hover:bg-gray-50 transition cursor-pointer"
                >
                  <td className="py-3 px-4">{n.message}</td>
                  <td className="py-3 px-4 text-gray-600">
                    {new Date(n.createdAt).toLocaleString("vi-VN", {
                      hour: "2-digit",
                      minute: "2-digit",
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
