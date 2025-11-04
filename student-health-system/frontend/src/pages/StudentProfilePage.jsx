import { useEffect, useState } from "react";
import { getMyFullInfo, updateProfile } from "../services/studentApi";

export default function StudentProfilePage() {
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({});
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      const res = await getMyFullInfo();
      setProfile(res.data);
      setForm(res.data.profile || {});
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      await updateProfile(form);
      setMessage("✅ Cập nhật hồ sơ thành công!");
      setEditing(false);
    } catch (err) {
      setMessage("❌ Cập nhật thất bại!");
    }
  };

  if (!profile) return <div className="p-8 text-center">⏳ Đang tải dữ liệu...</div>;

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">🧑‍🎓 Hồ sơ cá nhân</h1>

      {message && <p className="mb-4 text-center text-green-600">{message}</p>}

      <div className="space-y-4 bg-white p-6 shadow rounded-lg">
        <div>
          <label className="block text-sm font-medium">Họ và tên</label>
          <input
            type="text"
            name="full_name"
            value={form.full_name || ""}
            disabled={!editing}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Ngày sinh</label>
          <input
            type="date"
            name="date_of_birth"
            value={form.date_of_birth || ""}
            disabled={!editing}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Nhóm máu</label>
          <input
            type="text"
            name="blood_type"
            value={form.blood_type || ""}
            disabled={!editing}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Dị ứng</label>
          <textarea
            name="allergies"
            value={form.allergies || ""}
            disabled={!editing}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Tiền sử bệnh</label>
          <textarea
            name="medical_history"
            value={form.medical_history || ""}
            disabled={!editing}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
        </div>

        {editing ? (
          <div className="flex gap-3">
            <button onClick={handleSave} className="px-4 py-2 bg-blue-600 text-white rounded">
              💾 Lưu
            </button>
            <button onClick={() => setEditing(false)} className="px-4 py-2 bg-gray-400 text-white rounded">
              ✖️ Hủy
            </button>
          </div>
        ) : (
          <button onClick={() => setEditing(true)} className="px-4 py-2 bg-green-600 text-white rounded">
            ✏️ Chỉnh sửa
          </button>
        )}
      </div>
    </div>
  );
}
