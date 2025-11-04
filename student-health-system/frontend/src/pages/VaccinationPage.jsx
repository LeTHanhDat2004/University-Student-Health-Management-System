import { useEffect, useState } from "react";
import { getVaccinationRecords } from "../services/vaccinationApi";

export default function VaccinationPage() {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    const fetchRecords = async () => {
      const res = await getVaccinationRecords();
      setRecords(res.data);
    };
    fetchRecords();
  }, []);

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">💉 Hồ sơ tiêm chủng</h1>

      {records.length === 0 ? (
        <p className="text-center text-gray-600">📭 Chưa có dữ liệu tiêm chủng.</p>
      ) : (
        <div className="space-y-4">
          {records.map((record) => (
            <div key={record.id} className="bg-white shadow p-4 rounded-lg">
              <p className="text-lg font-semibold">💉 Vắc xin: {record.vaccine_name}</p>
              <p>📅 Ngày tiêm: {record.date_administered}</p>
              <p>🏥 Tiêm tại: {record.administered_by || "Chưa rõ"}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
