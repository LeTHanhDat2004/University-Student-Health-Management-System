import React, { useEffect, useState } from "react";
import { getLinkedStudents, getAppointments } from "../../services/familyApi";

export default function FamilyAppointmentsPage() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const sRes = await getLinkedStudents();
      if (sRes.data?.id) {
        const aRes = await getAppointments(sRes.data.id);
        setAppointments(aRes.data);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">📅 Lịch khám</h1>
      {appointments.length === 0 ? (
        <p>Không có lịch khám nào.</p>
      ) : (
        <div className="bg-white rounded-xl shadow">
          <table className="min-w-full">
            <thead>
              <tr className="bg-green-600 text-white text-left">
                <th className="py-3 px-4">📅 Ngày khám</th>
                <th className="py-3 px-4">📍 Trạng thái</th>
                <th className="py-3 px-4">📝 Ghi chú</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((a) => (
                <tr key={a.id} className="border-b hover:bg-gray-50">
                  <td className="py-2 px-4">{new Date(a.appointment_time).toLocaleString()}</td>
                  <td className="py-2 px-4">{a.status}</td>
                  <td className="py-2 px-4">{a.notes || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
