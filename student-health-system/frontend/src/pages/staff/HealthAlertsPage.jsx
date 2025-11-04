import { useEffect, useState } from "react";
import { getMedicalRecords } from "../../services/medicalApi";
import { getNotifications, markNotificationRead } from "../../services/notificationApi";
import { format } from "date-fns";

export default function HealthAlertsPage() {
  const [medicalRecords, setMedicalRecords] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");


  const fetchMedicalData = async () => {
    try {
      const res = await getMedicalRecords();
      setMedicalRecords(res.data);
    } catch (error) {
      console.error("❌ Lỗi tải hồ sơ y tế:", error);
    }
  };


  const fetchNotifications = async () => {
    try {
      const res = await getNotifications();
      setNotifications(res.data);
    } catch (error) {
      console.error("❌ Lỗi tải thông báo:", error);
    }
  };

  useEffect(() => {
    Promise.all([fetchMedicalData(), fetchNotifications()]).finally(() =>
      setLoading(false)
    );
  }, []);


  const highRiskRecords = medicalRecords.filter(
    (r) =>
      r.diagnosis?.toLowerCase().includes("cúm") ||
      r.diagnosis?.toLowerCase().includes("covid") ||
      r.diagnosis?.toLowerCase().includes("sốt") ||
      r.diagnosis?.toLowerCase().includes("truyền nhiễm")
  );

  const filteredNotifications =
    filter === "unread"
      ? notifications.filter((n) => !n.is_read)
      : notifications;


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
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">🚨 Trung tâm cảnh báo sức khỏe</h1>

      {loading ? (
        <div>⏳ Đang tải dữ liệu...</div>
      ) : (
        <>
         
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-red-600 text-white p-6 rounded-lg shadow text-center">
              <p className="text-4xl font-bold">{highRiskRecords.length}</p>
              <p>Ca bệnh nguy cơ cao</p>
            </div>
            <div className="bg-blue-600 text-white p-6 rounded-lg shadow text-center">
              <p className="text-4xl font-bold">
                {notifications.filter((n) => !n.is_read).length}
              </p>
              <p>Thông báo chưa xử lý</p>
            </div>
            <div className="bg-green-600 text-white p-6 rounded-lg shadow text-center">
              <p className="text-4xl font-bold">{medicalRecords.length}</p>
              <p>Tổng hồ sơ đã ghi nhận</p>
            </div>
          </div>

        
          <div className="bg-white rounded-lg shadow p-6 mb-10">
            <h2 className="text-xl font-semibold mb-4">🩺 Ca bệnh cần theo dõi</h2>
            {highRiskRecords.length === 0 ? (
              <p className="text-gray-600">✅ Hiện không có ca bệnh nguy cơ cao.</p>
            ) : (
              <table className="min-w-full text-sm">
                <thead className="bg-red-500 text-white">
                  <tr>
                    <th className="px-4 py-2">📧 Sinh viên</th>
                    <th className="px-4 py-2">📅 Ngày khám</th>
                    <th className="px-4 py-2">🩺 Chẩn đoán</th>
                    <th className="px-4 py-2">💊 Điều trị</th>
                    <th className="px-4 py-2">👩‍⚕️ Bác sĩ</th>
                  </tr>
                </thead>
                <tbody>
                  {highRiskRecords.map((r) => (
                    <tr key={r.id} className="border-b hover:bg-red-50">
                      <td className="px-4 py-2">{r.student?.email}</td>
                      <td className="px-4 py-2">
                        {format(new Date(r.record_date), "dd/MM/yyyy")}
                      </td>
                      <td className="px-4 py-2">{r.diagnosis}</td>
                      <td className="px-4 py-2">{r.treatment || "—"}</td>
                      <td className="px-4 py-2">{r.creator?.email}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>


          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">🔔 Cảnh báo từ hệ thống</h2>
              <select
                className="border rounded-lg px-4 py-2"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="all">Tất cả</option>
                <option value="unread">Chưa xử lý</option>
              </select>
            </div>

            {filteredNotifications.length === 0 ? (
              <p className="text-gray-600">📭 Không có cảnh báo nào.</p>
            ) : (
              <ul className="divide-y max-h-96 overflow-y-auto">
                {filteredNotifications.map((n) => (
                  <li
                    key={n.id}
                    className={`p-4 flex justify-between items-center ${
                      !n.is_read ? "bg-blue-50" : ""
                    }`}
                  >
                    <div>
                      <p className="font-semibold">{n.message}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        🕐 {new Date(n.createdAt).toLocaleString()}
                      </p>
                    </div>
                    {!n.is_read && (
                      <button
                        onClick={() => handleMarkAsRead(n.id)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm"
                      >
                        ✅ Đánh dấu đã xử lý
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </div>
  );
}
