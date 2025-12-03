import { useEffect, useState } from "react";
import { getMedicalRecords } from "../../services/medicalApi";
import { getVaccinationRecords } from "../../services/vaccinationApi";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { format } from "date-fns";

export default function ReportsPage() {
  const [medicalRecords, setMedicalRecords] = useState([]);
  const [vaccinations, setVaccinations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [medRes, vacRes] = await Promise.all([
          getMedicalRecords(),
          getVaccinationRecords(),
        ]);
        setMedicalRecords(medRes.data);
        setVaccinations(vacRes.data);
      } catch (err) {
        console.error("❌ Lỗi tải dữ liệu báo cáo:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="p-8">⏳ Đang tải dữ liệu báo cáo...</div>;


  const monthlyVisits = {};
  medicalRecords.forEach((r) => {
    const month = format(new Date(r.record_date), "MM/yyyy");
    monthlyVisits[month] = (monthlyVisits[month] || 0) + 1;
  });
  const monthlyData = Object.entries(monthlyVisits).map(([month, count]) => ({
    month,
    count,
  }));


  const diseaseCounts = {};
  medicalRecords.forEach((r) => {
    const d = r.diagnosis?.trim();
    if (d) diseaseCounts[d] = (diseaseCounts[d] || 0) + 1;
  });
  const diseaseData = Object.entries(diseaseCounts).map(([name, value]) => ({
    name,
    value,
  }));


  const vaccinationByMonth = {};
  vaccinations.forEach((v) => {
    const month = format(new Date(v.date_administered), "MM/yyyy");
    vaccinationByMonth[month] = (vaccinationByMonth[month] || 0) + 1;
  });
  const vaccinationData = Object.entries(vaccinationByMonth).map(
  ([month, count]) => ({ month, count })
);


  const COLORS = ["#2563EB", "#16A34A", "#F59E0B", "#DC2626", "#8B5CF6"];

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">📈 Báo cáo & Phân tích sức khỏe sinh viên</h1>

    
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-blue-600 text-white p-6 rounded-lg text-center shadow">
          <p className="text-4xl font-bold">{medicalRecords.length}</p>
          <p>Tổng số hồ sơ khám bệnh</p>
        </div>
        <div className="bg-green-600 text-white p-6 rounded-lg text-center shadow">
          <p className="text-4xl font-bold">{vaccinations.length}</p>
          <p>Tổng số mũi tiêm</p>
        </div>
        <div className="bg-amber-500 text-white p-6 rounded-lg text-center shadow">
          <p className="text-4xl font-bold">
            {Object.keys(diseaseCounts).length}
          </p>
          <p>Số loại bệnh đã ghi nhận</p>
        </div>
      </div>

   
      <div className="bg-white shadow rounded-lg p-6 mb-10">
        <h2 className="text-xl font-semibold mb-4">📆 Số lượt khám theo tháng</h2>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value) => [`${value} lượt`, "Số lượt khám"]} />
            <Legend />
            <Line
              type="monotone"
              dataKey="count"
              name="Số lượt khám"
              stroke="#2563EB"
              strokeWidth={3}
              activeDot={{ r: 8 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

   
      <div className="bg-white shadow rounded-lg p-6 mb-10">
        <h2 className="text-xl font-semibold mb-4">🩺 Phân bố bệnh phổ biến</h2>
        <ResponsiveContainer width="100%" height={400}>
          <PieChart>
            <Pie
              data={diseaseData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={150}
              label
            >
              {diseaseData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>


      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">💉 Số mũi tiêm theo tháng</h2>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={vaccinationData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value) => [`${value} mũi`, "Số mũi tiêm"]} />
            <Legend />
            <Bar dataKey="count" fill="#16A34A" barSize={50} name="Số mũi tiêm" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
