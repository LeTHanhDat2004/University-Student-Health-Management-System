import { useEffect, useState } from "react";
import {
  getAllMedicalRecords,
  createMedicalRecord, getAllStudents
} from "../../services/staffApi";

import { getAllAppointments } from "../../services/staffApi";
import { format } from "date-fns";

export default function MedicalRecordsManagePage() {
  const [records, setRecords] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newRecord, setNewRecord] = useState({
    student_id: "",
    appointment_id: "",
    diagnosis: "",
    treatment: "",
  });


  const fetchData = async () => {
    try {
      const [recordsRes, appointmentsRes, studentsRes] = await Promise.all([
        getAllMedicalRecords(),
        getAllAppointments(),
        getAllStudents(),
      ]);
      setRecords(recordsRes.data);
      setAppointments(appointmentsRes.data);
      setStudents(studentsRes.data);
    } catch (err) {
      console.error("❌ Lỗi tải dữ liệu:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);


  const handleCreateRecord = async (e) => {
    e.preventDefault();
    try {
      await createMedicalRecord(newRecord);
      setShowModal(false);
      setNewRecord({
        student_id: "",
        appointment_id: "",
        diagnosis: "",
        treatment: "",
      });
      fetchData();
    } catch (err) {
      console.error("❌ Lỗi tạo hồ sơ:", err);
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">🩺 Quản lý hồ sơ bệnh án</h1>

    
      <div className="flex justify-end mb-4">
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          ➕ Thêm hồ sơ mới
        </button>
      </div>


      <div className="overflow-x-auto bg-white shadow rounded-lg">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="px-6 py-3">📧 Sinh viên</th>
              <th className="px-6 py-3">📅 Ngày khám</th>
              <th className="px-6 py-3">🩺 Chẩn đoán</th>
              <th className="px-6 py-3">💊 Điều trị</th>
              <th className="px-6 py-3">👩‍⚕️ Bác sĩ phụ trách</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" className="text-center py-6">
                  ⏳ Đang tải dữ liệu...
                </td>
              </tr>
            ) : records.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center py-6">
                  📭 Chưa có hồ sơ nào.
                </td>
              </tr>
            ) : (
              records.map((record) => (
                <tr
                  key={record.id}
                  className="border-b hover:bg-blue-50 transition"
                >
                  <td className="px-6 py-4">{record.student?.email}</td>
                  <td className="px-6 py-4">
                    {format(new Date(record.record_date), "dd/MM/yyyy")}
                  </td>
                  <td className="px-6 py-4">{record.diagnosis}</td>
                  <td className="px-6 py-4">{record.treatment || "—"}</td>
                  <td className="px-6 py-4">{record.creator?.email}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>


      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-lg relative">
            <h2 className="text-2xl font-bold mb-6">➕ Tạo hồ sơ bệnh án</h2>

            <form onSubmit={handleCreateRecord} className="space-y-4">
              <div>
                <label className="block font-medium mb-1">
                  👤 Sinh viên:
                </label>
                <select
    className="border rounded-lg px-4 py-2 w-full"
    value={newRecord.student_id}
    onChange={(e) =>
      setNewRecord({ ...newRecord, student_id: e.target.value })
    }
    required
  >
    <option value="">-- Chọn sinh viên --</option>
    {students.map((s) => (
      <option key={s.id} value={s.id}>
        {s.email} {s.profile?.full_name ? `– ${s.profile.full_name}` : ""}
      </option>
    ))}
  </select>
              </div>

              <div>
                <label className="block font-medium mb-1">
                  📅 Liên kết lịch hẹn:
                </label>
                <select
                  className="border rounded-lg px-4 py-2 w-full"
                  value={newRecord.appointment_id}
                  onChange={(e) =>
                    setNewRecord({
                      ...newRecord,
                      appointment_id: e.target.value,
                    })
                  }
                >
                  <option value="">-- Không chọn --</option>
                  {appointments.map((app) => (
                    <option key={app.id} value={app.id}>
                      {app.student?.email} –{" "}
                      {format(new Date(app.appointment_time), "dd/MM/yyyy HH:mm")}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-medium mb-1">🩺 Chẩn đoán:</label>
                <textarea
                  className="border rounded-lg px-4 py-2 w-full"
                  rows="3"
                  value={newRecord.diagnosis}
                  onChange={(e) =>
                    setNewRecord({ ...newRecord, diagnosis: e.target.value })
                  }
                  required
                ></textarea>
              </div>

              <div>
                <label className="block font-medium mb-1">💊 Điều trị:</label>
                <textarea
                  className="border rounded-lg px-4 py-2 w-full"
                  rows="3"
                  value={newRecord.treatment}
                  onChange={(e) =>
                    setNewRecord({ ...newRecord, treatment: e.target.value })
                  }
                ></textarea>
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
                >
                  ❌ Hủy
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  💾 Lưu hồ sơ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
