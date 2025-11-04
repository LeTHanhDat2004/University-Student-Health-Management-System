import React, { useEffect, useState } from "react";
import { getLinkedStudents, getMedicalRecords } from "../../services/familyApi";

export default function FamilyMedicalRecordsPage() {
  const [records, setRecords] = useState([]);
  const [student, setStudent] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const sRes = await getLinkedStudents();
      setStudent(sRes.data);
      if (sRes.data?.id) {
        const rRes = await getMedicalRecords(sRes.data.id);
        setRecords(rRes.data);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">🩺 Hồ sơ y tế</h1>
      {records.length === 0 ? (
        <p>Chưa có hồ sơ y tế.</p>
      ) : (
        <div className="grid gap-4">
          {records.map((r) => (
            <div key={r.id} className="bg-white p-4 rounded-lg shadow">
              <h2 className="text-xl font-semibold">📌 Chẩn đoán: {r.diagnosis}</h2>
              <p><strong>Điều trị:</strong> {r.treatment}</p>
              <p><strong>Ngày:</strong> {new Date(r.createdAt).toLocaleDateString()}</p>
              <p><strong>Bác sĩ:</strong> {r.creator?.email || "N/A"}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
