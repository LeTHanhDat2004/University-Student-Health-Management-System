import { useEffect, useState } from "react";
import {
  getAllVaccinationRecords,
  createVaccinationRecord,
  deleteVaccinationRecord,
  getAllStudents
} from "../../services/staffApi";
import { format } from "date-fns";

export default function VaccinationManagePage() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [students, setStudents] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [newRecord, setNewRecord] = useState({
    student_id: "",
    vaccine_name: "",
    date_administered: "",
    administered_by: "",
  });


  const fetchRecords = async () => {
    try {
      const res = await getAllVaccinationRecords();
      setRecords(res.data);
    } catch (err) {
      console.error("❌ Lỗi tải hồ sơ tiêm chủng:", err);
    } finally {
      setLoading(false);
    }
  };

 useEffect(() => {
  const loadData = async () => {
    try {
      const [vaccRes, studentsRes] = await Promise.all([
        getAllVaccinationRecords(),
        getAllStudents(),
      ]);
      setRecords(vaccRes.data);
      setStudents(studentsRes.data);
    } catch (err) {
      console.error("❌ Lỗi tải dữ liệu:", err);
    } finally {
      setLoading(false);
    }
  };
  loadData();
}, []);


 
  const handleCreateRecord = async (e) => {
    e.preventDefault();
    try {
      await createVaccinationRecord(newRecord);
      setShowModal(false);
      setNewRecord({
        student_id: "",
        vaccine_name: "",
        date_administered: "",
        administered_by: "",
      });
      fetchRecords();
    } catch (err) {
      console.error("❌ Lỗi thêm hồ sơ:", err);
    }
  };


  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa hồ sơ này?")) return;
    try {
      await deleteVaccinationRecord(id);
      fetchRecords();
    } catch (err) {
      console.error("❌ Lỗi xóa hồ sơ:", err);
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">💉 Quản lý hồ sơ tiêm chủng</h1>


      <div className="flex justify-end mb-4">
        <button
          onClick={() => setShowModal(true)}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
        >
          ➕ Thêm hồ sơ mới
        </button>
      </div>


      <div className="overflow-x-auto bg-white shadow rounded-lg">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-green-600 text-white">
            <tr>
              <th className="px-6 py-3">📧 Sinh viên</th>
              <th className="px-6 py-3">💉 Tên vắc-xin</th>
              <th className="px-6 py-3">📆 Ngày tiêm</th>
              <th className="px-6 py-3">🏥 Nơi tiêm</th>
              <th className="px-6 py-3 text-right">⚙️ Hành động</th>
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
                  📭 Chưa có hồ sơ tiêm chủng nào.
                </td>
              </tr>
            ) : (
              records.map((record) => (
                <tr
                  key={record.id}
                  className="border-b hover:bg-green-50 transition"
                >
                  <td className="px-6 py-4">{record.student?.email}</td>
                  <td className="px-6 py-4">{record.vaccine_name}</td>
                  <td className="px-6 py-4">
                    {format(new Date(record.date_administered), "dd/MM/yyyy")}
                  </td>
                  <td className="px-6 py-4">{record.administered_by || "—"}</td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleDelete(record.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                    >
                      🗑️ Xóa
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>


      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-lg relative">
            <h2 className="text-2xl font-bold mb-6">➕ Thêm hồ sơ tiêm chủng</h2>

            <form onSubmit={handleCreateRecord} className="space-y-4">
              <div>
                <label className="block font-medium mb-1">
                  👤 Sinh viên (ID người dùng):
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
        {s.email}
      </option>
    ))}
  </select>
              </div>

              <div>
                <label className="block font-medium mb-1">💉 Tên vắc-xin:</label>
                <input
                  type="text"
                  className="border rounded-lg px-4 py-2 w-full"
                  placeholder="VD: Pfizer, Moderna..."
                  value={newRecord.vaccine_name}
                  onChange={(e) =>
                    setNewRecord({
                      ...newRecord,
                      vaccine_name: e.target.value,
                    })
                  }
                  required
                />
              </div>

              <div>
                <label className="block font-medium mb-1">📆 Ngày tiêm:</label>
                <input
                  type="date"
                  className="border rounded-lg px-4 py-2 w-full"
                  value={newRecord.date_administered}
                  onChange={(e) =>
                    setNewRecord({
                      ...newRecord,
                      date_administered: e.target.value,
                    })
                  }
                  required
                />
              </div>

              <div>
                <label className="block font-medium mb-1">🏥 Nơi tiêm:</label>
                <input
                  type="text"
                  className="border rounded-lg px-4 py-2 w-full"
                  placeholder="Tên nhân viên hoặc cơ sở y tế"
                  value={newRecord.administered_by}
                  onChange={(e) =>
                    setNewRecord({
                      ...newRecord,
                      administered_by: e.target.value,
                    })
                  }
                />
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
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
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
