import { useEffect, useState } from "react";
import api from "../services/api";

export default function StudentDashboardPage() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get("/students/me");
        setStats(res.data);
      } catch (err) {
        console.error("❌ Lỗi tải dữ liệu sinh viên:", err);
      }
    };
    fetchData();
  }, []);

  if (!stats) return <div className="p-8">⏳ Đang tải thông tin...</div>;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-blue-700 mb-6">🎓 Tổng quan cá nhân</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-blue-600 text-white p-6 rounded-lg shadow text-center">
          <p className="text-4xl font-bold">{stats.vaccinations.length}</p>
          <p>Tiêm chủng</p>
        </div>

        <div className="bg-green-500 text-white p-6 rounded-lg shadow text-center">
          <p className="text-4xl font-bold">{stats.appointments.length}</p>
          <p>Lịch khám</p>
        </div>

        
      </div>

      <div className="mt-10 bg-white p-6 rounded-lg shadow border border-blue-100">
        <h2 className="text-lg font-semibold text-blue-700 mb-3">🧾 Hồ sơ cá nhân</h2>
        <p><strong>Họ tên:</strong> {stats.profile?.full_name}</p>
        {stats.profile?.gender && <p><strong>Giới tính:</strong> {stats.profile.gender}</p>}
{stats.profile?.dob && <p><strong>Ngày sinh:</strong> {stats.profile.dob}</p>}
        <p><strong>Email:</strong> {stats.user?.email}</p>
      </div>
    </div>
  );
}
