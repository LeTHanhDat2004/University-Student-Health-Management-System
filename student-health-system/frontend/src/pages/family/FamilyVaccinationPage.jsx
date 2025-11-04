import React, { useEffect, useState } from "react";
import { getLinkedStudents, getVaccinations } from "../../services/familyApi";

export default function FamilyVaccinationPage() {
  const [vaccinations, setVaccinations] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const sRes = await getLinkedStudents();
      if (sRes.data?.id) {
        const vRes = await getVaccinations(sRes.data.id);
        setVaccinations(vRes.data);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">💉 Lịch tiêm chủng</h1>
      {vaccinations.length === 0 ? (
        <p>Chưa có dữ liệu tiêm chủng.</p>
      ) : (
        <table className="min-w-full bg-white rounded-xl shadow overflow-hidden">
          <thead>
            <tr className="bg-green-600 text-white text-left">
              <th className="py-3 px-4">💉 Vắc xin</th>
              <th className="py-3 px-4">📅 Ngày tiêm</th>
              <th className="py-3 px-4">👨‍⚕️ Người tiêm</th>
            </tr>
          </thead>
          <tbody>
            {vaccinations.map((v) => (
              <tr key={v.id} className="border-b hover:bg-gray-50">
                <td className="py-2 px-4">{v.vaccine_name}</td>
                <td className="py-2 px-4">{new Date(v.date_administered).toLocaleDateString()}</td>
                <td className="py-2 px-4">{v.administered_by}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
