import { useEffect, useState } from "react";
import {
  getAllAppointments,
  updateAppointmentStatus,
} from "../../services/staffApi";
import { format } from "date-fns";

export default function AppointmentsManagePage() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");


  const fetchAppointments = async () => {
    try {
      const res = await getAllAppointments();
      setAppointments(res.data);
    } catch (error) {
      console.error("❌ Lỗi tải lịch hẹn:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);


  const handleStatusUpdate = async (id, status) => {
    try {
      await updateAppointmentStatus(id, { status });
      setAppointments((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status } : a))
      );
    } catch (error) {
      console.error("❌ Lỗi cập nhật trạng thái:", error);
    }
  };


  const filteredAppointments = appointments.filter((a) => {
    const matchStatus =
      selectedStatus === "all" ? true : a.status === selectedStatus;
    const matchSearch =
      a.student?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.reason?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">📅 Quản lý lịch khám</h1>


      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <input
          type="text"
          placeholder="🔎 Tìm kiếm theo email hoặc lý do..."
          className="border border-gray-300 rounded-lg px-4 py-2 w-full md:w-1/3"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          className="border border-gray-300 rounded-lg px-4 py-2"
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
        >
          <option value="all">Tất cả trạng thái</option>
          <option value="scheduled">📅 Đã đặt lịch</option>
          <option value="completed">✅ Hoàn thành</option>
          <option value="cancelled">❌ Đã hủy</option>
        </select>
      </div>


      <div className="overflow-x-auto bg-white shadow rounded-lg">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="px-6 py-3">📧 Sinh viên</th>
              <th className="px-6 py-3">📆 Thời gian</th>
              <th className="px-6 py-3">📌 Lý do</th>
              <th className="px-6 py-3">👩‍⚕️ Nhân viên</th>
              <th className="px-6 py-3">📊 Trạng thái</th>
              <th className="px-6 py-3 text-right">⚙️ Hành động</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="text-center py-6">
                  ⏳ Đang tải dữ liệu...
                </td>
              </tr>
            ) : filteredAppointments.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center py-6">
                  📭 Không có lịch hẹn nào phù hợp.
                </td>
              </tr>
            ) : (
              filteredAppointments.map((appointment) => (
                <tr
                  key={appointment.id}
                  className="border-b hover:bg-blue-50 transition"
                >
                  <td className="px-6 py-4">{appointment.student?.email}</td>
                  <td className="px-6 py-4">
                    {format(new Date(appointment.appointment_time), "dd/MM/yyyy HH:mm")}
                  </td>
                  <td className="px-6 py-4">{appointment.reason}</td>
                  <td className="px-6 py-4">
                    {appointment.staff?.email || "⏳ Chưa phân công"}
                  </td>
                  <td className="px-6 py-4 font-semibold">
                    {appointment.status === "scheduled" && (
                      <span className="text-blue-600">📅 Đã đặt</span>
                    )}
                    {appointment.status === "completed" && (
                      <span className="text-green-600">✅ Hoàn thành</span>
                    )}
                    {appointment.status === "cancelled" && (
                      <span className="text-red-600">❌ Đã hủy</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    {appointment.status !== "completed" && (
                      <button
                        onClick={() => handleStatusUpdate(appointment.id, "completed")}
                        className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded"
                      >
                        ✅ Hoàn thành
                      </button>
                    )}
                    {appointment.status !== "cancelled" && (
                      <button
                        onClick={() => handleStatusUpdate(appointment.id, "cancelled")}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                      >
                        ❌ Hủy
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
