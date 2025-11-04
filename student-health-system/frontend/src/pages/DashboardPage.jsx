import { useEffect, useState } from "react";
import { getOverview } from "../services/dashboardApi";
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
} from "recharts";

export default function DashboardPage() {
  const [overview, setOverview] = useState(null);

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        const res = await getOverview();
        setOverview(res.data);
      } catch (err) {
        console.error("❌ Lỗi tải dữ liệu tổng quan:", err);
      }
    };
    fetchOverview();
  }, []);

  if (!overview) return <div className="p-8">⏳ Đang tải dữ liệu tổng quan...</div>;

  const userData = [
    { name: "Sinh viên", value: overview.userCounts.students },
    { name: "Nhân viên y tế", value: overview.userCounts.staff },
    { name: "Phụ huynh", value: overview.userCounts.families },
  ];

  const COLORS = ["#4F46E5", "#16A34A", "#F59E0B"];

  const appointmentData = [
    {
      name: "Lịch khám hôm nay",
      Lịch_hẹn: overview.appointmentCounts.today,
    },
  ];

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">📊 Tổng quan hệ thống sức khỏe sinh viên</h1>


      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <div className="bg-blue-600 text-white p-6 rounded-lg shadow text-center">
          <p className="text-4xl font-bold">{overview.userCounts.total}</p>
          <p>Tổng số người dùng</p>
        </div>
        <div className="bg-indigo-500 text-white p-6 rounded-lg shadow text-center">
          <p className="text-4xl font-bold">{overview.userCounts.students}</p>
          <p>Sinh viên</p>
        </div>
        <div className="bg-green-500 text-white p-6 rounded-lg shadow text-center">
          <p className="text-4xl font-bold">{overview.userCounts.staff}</p>
          <p>Nhân viên y tế</p>
        </div>
        <div className="bg-amber-500 text-white p-6 rounded-lg shadow text-center">
          <p className="text-4xl font-bold">{overview.appointmentCounts.today}</p>
          <p>Lịch khám hôm nay</p>
        </div>
      </div>

    
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="bg-white p-6 shadow rounded-lg">
          <h2 className="text-xl font-semibold mb-4">📈 Phân bố người dùng</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={userData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={110}
                label
              >
                {userData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

      
        <div className="bg-white p-6 shadow rounded-lg">
          <h2 className="text-xl font-semibold mb-4">📅 Lịch khám hôm nay</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={appointmentData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="Lịch_hẹn" fill="#3B82F6" barSize={80} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>


      <div className="mt-10 bg-blue-50 p-6 rounded-lg border border-blue-200 shadow-sm">
        <h2 className="text-xl font-semibold mb-3">📌 Gợi ý hành động</h2>
        <ul className="list-disc ml-6 text-gray-700 space-y-2">
          <li>📅 Theo dõi và tối ưu hóa lịch khám để tránh quá tải vào giờ cao điểm.</li>
          <li>💉 Theo dõi tỷ lệ tiêm chủng và nhắc nhở sinh viên chưa tiêm.</li>
          <li>📊 Phân tích dữ liệu y tế theo thời gian để phát hiện sớm nguy cơ dịch bệnh.</li>
          <li>🔔 Sử dụng thông báo tự động để nhắc lịch khám và các chiến dịch y tế.</li>
        </ul>
      </div>
    </div>
  );
}
