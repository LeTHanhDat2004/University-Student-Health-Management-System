import { useEffect, useState } from "react";
import { createAppointment, getAppointments, cancelAppointment } from "../services/appointmentApi";

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [form, setForm] = useState({ appointment_time: "", reason: "" });

  const fetchAppointments = async () => {
    const res = await getAppointments();
    setAppointments(res.data);
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createAppointment(form);
    setForm({ appointment_time: "", reason: "" });
    fetchAppointments();
  };

  const handleCancel = async (id) => {
    await cancelAppointment(id);
    fetchAppointments();
  };

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">📅 Lịch khám bệnh</h1>

      <form onSubmit={handleSubmit} className="bg-white shadow p-6 rounded-lg space-y-4 mb-8">
        <div>
          <label className="block text-sm font-medium">Thời gian khám</label>
          <input
            type="datetime-local"
            value={form.appointment_time}
            onChange={(e) => setForm({ ...form, appointment_time: e.target.value })}
            className="w-full p-2 border rounded"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Lý do khám</label>
          <textarea
            value={form.reason}
            onChange={(e) => setForm({ ...form, reason: e.target.value })}
            className="w-full p-2 border rounded"
            required
          />
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded">📌 Đặt lịch</button>
      </form>

      <h2 className="text-2xl font-semibold mb-4">📜 Danh sách lịch khám</h2>
      <div className="space-y-3">
        {appointments.map((a) => (
          <div key={a.id} className="border p-4 rounded bg-white flex justify-between items-center">
            <div>
              <p className="font-medium">🕐 {new Date(a.appointment_time).toLocaleString()}</p>
              <p>📍 {a.reason}</p>
              <p className="text-sm">Trạng thái: <strong>{a.status}</strong></p>
            </div>
            {a.status === "scheduled" && (
              <button onClick={() => handleCancel(a.id)} className="px-3 py-1 bg-red-600 text-white rounded">
                ❌ Hủy
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
