import { useEffect, useState } from "react";
import { getMedicalRecords } from "../services/medicalApi";

export default function MedicalRecordsPage() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRecord, setSelectedRecord] = useState(null);

  useEffect(() => {
    loadRecords();
  }, []);

  const loadRecords = async () => {
    try {
      const res = await getMedicalRecords();
      setRecords(res.data);
    } catch (err) {
      console.error("❌ Không thể tải hồ sơ khám:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-6">🩺 Hồ sơ khám bệnh</h1>

      {loading ? (
        <p className="text-gray-500">⏳ Đang tải dữ liệu...</p>
      ) : records.length === 0 ? (
        <p className="text-gray-500">📭 Chưa có hồ sơ khám nào.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="py-3 px-4 text-left">📅 Ngày khám</th>
                <th className="py-3 px-4 text-left">👨‍⚕️ Bác sĩ</th>
                <th className="py-3 px-4 text-left">🩹 Chẩn đoán</th>
                <th className="py-3 px-4 text-left">📄 Chi tiết</th>
              </tr>
            </thead>
            <tbody>
              {records.map((r) => (
                <tr
                  key={r.id}
                  className="border-b hover:bg-blue-50 cursor-pointer"
                  onClick={() => setSelectedRecord(r)}
                >
                  <td className="py-2 px-4">
                    {new Date(r.record_date).toLocaleDateString()}
                  </td>
                  <td className="py-2 px-4">{r.creator?.email || "—"}</td>
                  <td className="py-2 px-4 truncate max-w-xs">{r.diagnosis}</td>
                  <td className="py-2 px-4 text-blue-600 underline">Xem chi tiết</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

     
      {selectedRecord && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-2xl p-6 rounded-lg shadow-xl relative">
            <button
              onClick={() => setSelectedRecord(null)}
              className="absolute top-3 right-3 text-gray-600 hover:text-red-600 text-xl"
            >
              ✖
            </button>

            <h2 className="text-2xl font-semibold mb-4">📋 Chi tiết hồ sơ khám</h2>

            <div className="space-y-3 text-gray-700">
              <p>
                <strong>📅 Ngày khám:</strong>{" "}
                {new Date(selectedRecord.record_date).toLocaleString()}
              </p>
              <p>
                <strong>👨‍⚕️ Bác sĩ phụ trách:</strong>{" "}
                {selectedRecord.creator?.email || "Không rõ"}
              </p>
              <p>
                <strong>🩹 Chẩn đoán:</strong> {selectedRecord.diagnosis}
              </p>
              <p>
                <strong>💊 Phác đồ điều trị:</strong>{" "}
                {selectedRecord.treatment || "Không có thông tin"}
              </p>
              <p>
                <strong>📅 Lịch hẹn liên quan:</strong>{" "}
                {selectedRecord.appointment
                  ? new Date(selectedRecord.appointment.appointment_time).toLocaleString()
                  : "Không có"}
              </p>
              <p>
                <strong>📝 Ghi chú thêm:</strong>{" "}
                {selectedRecord.appointment?.notes || "—"}
              </p>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setSelectedRecord(null)}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
