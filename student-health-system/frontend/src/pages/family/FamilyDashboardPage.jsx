import React, { useEffect, useState } from "react";
import { getLinkedStudents, getFamilyNotifications } from "../../services/familyApi";

export default function FamilyDashboardPage() {
  const [student, setStudent] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const studentRes = await getLinkedStudents();
        setStudent(studentRes.data);

        const notifRes = await getFamilyNotifications();
        setNotifications(notifRes.data);
      } catch (err) {
        console.error("Lỗi tải dashboard:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <p className="text-center mt-10">⏳ Đang tải...</p>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">👨‍👩‍👧 Gia đình - Tổng quan</h1>


      {student ? (
        <div className="bg-white p-6 rounded-xl shadow-md mb-8">
          <h2 className="text-2xl font-semibold mb-3">📚 Sinh viên đang theo dõi</h2>
          <p><strong>Họ tên:</strong> {student.UserProfile.full_name}</p>
          <p><strong>Ngày sinh:</strong> {student.UserProfile.date_of_birth}</p>
          <p><strong>Nhóm máu:</strong> {student.UserProfile.blood_type || "Chưa cập nhật"}</p>
          <p><strong>Email:</strong> {student.email}</p>
        </div>
      ) : (
        <p className="text-red-600">❌ Chưa liên kết sinh viên nào.</p>
      )}

    
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-semibold mb-3">🔔 Thông báo gần đây</h2>
        {notifications.length > 0 ? (
          <ul className="space-y-2">
            {notifications.map((n) => (
              <li key={n.id} className="border-b pb-2">
                📩 {n.message} <span className="text-sm text-gray-500">({new Date(n.createdAt).toLocaleString()})</span>
              </li>
            ))}
          </ul>
        ) : (
          <p>Không có thông báo nào.</p>
        )}
      </div>
    </div>
  );
}
