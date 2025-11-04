import { useEffect, useState } from "react";
import { getOverview } from "../../services/dashboardApi";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function AdminDashboardPage() {
  const [overview, setOverview] = useState(null);

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        const res = await getOverview();
        console.log("📊 API overview trả về:", res.data);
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
    { name: "Nhân viên", value: overview.userCounts.staff },
    { name: "Phụ huynh", value: overview.userCounts.families },
  ];
  const COLORS = ["#4F46E5", "#16A34A", "#F59E0B"];

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">📊 Tổng quan hệ thống</h1>


      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <div className="bg-purple-600 text-white p-6 rounded-lg shadow text-center">
          <p className="text-4xl font-bold">{overview.userCounts.total}</p>
          <p>Tổng số người dùng</p>
        </div>
        <div className="bg-blue-500 text-white p-6 rounded-lg shadow text-center">
          <p className="text-4xl font-bold">{overview.userCounts.students}</p>
          <p>Sinh viên</p>
        </div>
        <div className="bg-green-500 text-white p-6 rounded-lg shadow text-center">
          <p className="text-4xl font-bold">{overview.userCounts.staff}</p>
          <p>Nhân viên</p>
        </div>
        <div className="bg-amber-500 text-white p-6 rounded-lg shadow text-center">
          <p className="text-4xl font-bold">{overview.appointmentCounts.today}</p>
          <p>Lịch khám hôm nay</p>
        </div>
      </div>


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
    </div>
  );
}
