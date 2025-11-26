import { useEffect, useState } from "react";
import { getStaffOverview, getHealthAlerts } from "../../services/staffApi";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
  LineChart,
  Line,
} from "recharts";

export default function StaffDashboardPage() {
  const [overview, setOverview] = useState(null);
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
  const fetchData = async () => {
    try {
      const [overviewRes, alertsRes] = await Promise.all([
        getStaffOverview(),
        getHealthAlerts(),
      ]);
      console.log("📊 Overview:", overviewRes.data);
      console.log("⚠️ Alerts raw:", alertsRes.data);

      setOverview(overviewRes.data);

      setAlerts(Array.isArray(alertsRes.data.riskyRecords) ? alertsRes.data.riskyRecords : []);
    } catch (err) {
      console.error("❌ Lỗi tải dữ liệu tổng quan:", err);
      setAlerts([]);
    }
  };
  fetchData();
}, []);


  if (!overview) return <div className="p-8">⏳ Đang tải dữ liệu...</div>;

 
  const recordData = [
    { name: "Hồ sơ khám bệnh", value: overview.totalRecords || 0 },
  { name: "Hồ sơ tiêm chủng", value: overview.totalVaccines || 0 },
  { name: "Lịch hẹn", value: overview.totalAppointments || 0 },
  ];

  const COLORS = ["#3B82F6", "#16A34A", "#F59E0B"];


  const monthlyData = overview.monthlyStats || [
    { month: "Tháng 1", visits: overview.totalAppointments || 0 },
    { month: "Tháng 2", visits: overview.totalAppointments || 0 },
    { month: "Tháng 3", visits: overview.totalAppointments || 0 },
  ];

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">📊 Tổng quan hoạt động y tế</h1>

     
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <div className="bg-green-600 text-white p-6 rounded-lg shadow text-center">
          <p className="text-4xl font-bold">{overview.studentsCount}</p>
          <p>Sinh viên đang theo dõi</p>
        </div>
        <div className="bg-blue-500 text-white p-6 rounded-lg shadow text-center">
          <p className="text-4xl font-bold">{overview.appointmentsToday}</p>
          <p>Lịch khám hôm nay</p>
        </div>
        <div className="bg-amber-500 text-white p-6 rounded-lg shadow text-center">
          <p className="text-4xl font-bold">{overview.pendingAlerts}</p>
          <p>Cảnh báo sức khỏe</p>
        </div>
        <div className="bg-indigo-600 text-white p-6 rounded-lg shadow text-center">
          <p className="text-4xl font-bold">{overview.completedCheckups}</p>
          <p>Lần khám đã hoàn tất</p>
        </div>
      </div>

   
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="bg-white p-6 shadow rounded-lg">
          <h2 className="text-xl font-semibold mb-4">📁 Phân bố loại hồ sơ</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={recordData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={110}
                label
              >
                {recordData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

    
        <div className="bg-white p-6 shadow rounded-lg">
          <h2 className="text-xl font-semibold mb-4">📆 Lượt khám theo tháng</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="visits" stroke="#3B82F6" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

    
      <div className="mt-10 bg-red-50 p-6 rounded-lg border border-red-200 shadow-sm">
        <h2 className="text-xl font-semibold mb-4">⚠️ Cảnh báo sức khỏe gần đây</h2>
        {alerts.length === 0 ? (
          <p className="text-gray-600">✅ Không có cảnh báo nào gần đây.</p>
        ) : (
          <ul className="divide-y divide-red-200">
            {alerts.map((alert) => (
              <li key={alert.id} className="py-3">
                <div className="flex justify-between items-center">
                  <p className="text-red-700 font-semibold">
                    📌 {alert.student_name} – {alert.message}
                  </p>
                  <span className="text-sm text-gray-500">
                    🕐 {new Date(alert.createdAt).toLocaleString()}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>


      <div className="mt-10 bg-green-50 p-6 rounded-lg border border-green-200 shadow-sm">
        <h2 className="text-xl font-semibold mb-3">📌 Gợi ý hành động</h2>
        <ul className="list-disc ml-6 text-gray-700 space-y-2">
          <li>📅 Xác nhận các lịch khám còn chờ để đảm bảo tiến độ khám chữa bệnh.</li>
          <li>💉 Kiểm tra danh sách sinh viên chưa hoàn thành tiêm chủng định kỳ.</li>
          <li>📊 Theo dõi xu hướng bệnh để phát hiện sớm nguy cơ dịch bệnh bùng phát.</li>
          <li>🔔 Gửi lời khuyên về giấc ngủ, dinh dưỡng cho sinh viên có cảnh báo.</li>
        </ul>
      </div>
    </div>
  );
}
