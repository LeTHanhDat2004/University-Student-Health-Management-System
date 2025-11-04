import { useEffect, useState } from "react";
import {
  getAllUsers,
  createUser,
  deleteUser,
} from "../../services/adminApi";
import api from "../../services/api";
import { toast } from "react-hot-toast";

export default function UserManagementPage() {
  const [users, setUsers] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newUser, setNewUser] = useState({
    email: "",
    password: "",
    fullName: "",
    role: "student",
    linkedStudentId: "",
  });

  useEffect(() => {
    loadUsers();
  }, []);


  const loadUsers = async () => {
    setLoading(true);
    try {
      const res = await getAllUsers();
      setUsers(res.data);
    } catch (err) {
      console.error("❌ Lỗi tải danh sách người dùng:", err);
    }
    setLoading(false);
  };

 
  const fetchStudents = async () => {
    try {
      const res = await api.get("/students");
      setStudents(res.data);
    } catch (err) {
      console.error("❌ Không thể tải danh sách sinh viên:", err);
    }
  };

  useEffect(() => {
    if (showModal) {
      fetchStudents();
    }
  }, [showModal]);

  
  const handleCreateUser = async () => {
    try {
      await createUser(newUser);
      toast.success("✅ Tạo tài khoản thành công");
      setShowModal(false);
      setNewUser({
        email: "",
        password: "",
        fullName: "",
        role: "student",
        linkedStudentId: "",
      });
      loadUsers();
    } catch (err) {
      toast.error("❌ Không thể tạo tài khoản");
    }
  };


  const handleDeleteUser = async (id) => {
    if (!confirm("Bạn có chắc muốn xóa người dùng này?")) return;
    try {
      await deleteUser(id);
      toast.success("🗑️ Xóa thành công");
      loadUsers();
    } catch (err) {
      toast.error("❌ Lỗi khi xóa người dùng");
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">👤 Quản lý người dùng</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
        >
          ➕ Thêm người dùng
        </button>
      </div>

      {loading ? (
        <p>⏳ Đang tải danh sách người dùng...</p>
      ) : (
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <table className="min-w-full border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 text-left">📧 Email</th>
                <th className="px-4 py-2 text-left">👤 Họ tên</th>
                <th className="px-4 py-2 text-left">🔑 Vai trò</th>
                <th className="px-4 py-2 text-left">📅 Ngày tạo</th>
                <th className="px-4 py-2 text-right">⚙️ Hành động</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr
                  key={u.id}
                  className="border-t hover:bg-gray-50 transition-colors"
                >
                  <td className="px-4 py-2">{u.email}</td>
                  <td className="px-4 py-2">
                    {u.UserProfile?.full_name || "—"}
                  </td>
                  <td className="px-4 py-2 capitalize">{u.role}</td>
                  <td className="px-4 py-2">
                    {new Date(u.createdAt).toLocaleDateString("vi-VN")}
                  </td>
                  <td className="px-4 py-2 text-right">
                    <button
                      onClick={() => handleDeleteUser(u.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm"
                    >
                      ❌ Xóa
                    </button>
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center py-4 text-gray-500">
                    📭 Không có người dùng nào.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

   
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-lg p-6 relative">
            <h2 className="text-2xl font-semibold mb-4">➕ Tạo người dùng mới</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  value={newUser.email}
                  onChange={(e) =>
                    setNewUser({ ...newUser, email: e.target.value })
                  }
                  className="w-full border rounded px-3 py-2"
                  placeholder="user@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Mật khẩu</label>
                <input
                  type="password"
                  value={newUser.password}
                  onChange={(e) =>
                    setNewUser({ ...newUser, password: e.target.value })
                  }
                  className="w-full border rounded px-3 py-2"
                  placeholder="••••••••"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Họ tên</label>
                <input
                  type="text"
                  value={newUser.fullName}
                  onChange={(e) =>
                    setNewUser({ ...newUser, fullName: e.target.value })
                  }
                  className="w-full border rounded px-3 py-2"
                  placeholder="Nguyễn Văn A"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Vai trò</label>
                <select
                  value={newUser.role}
                  onChange={(e) =>
                    setNewUser({ ...newUser, role: e.target.value })
                  }
                  className="w-full border rounded px-3 py-2"
                >
                  <option value="student">🎓 Student</option>
                  <option value="staff">👨‍⚕️ Staff</option>
                  <option value="family">👪 Family</option>
                </select>
              </div>


              {newUser.role === "family" && (
                <div>
                  <label className="block text-sm font-medium mb-1">
                    👨‍🎓 Liên kết với sinh viên
                  </label>
                  <select
                    value={newUser.linkedStudentId}
                    onChange={(e) =>
                      setNewUser({ ...newUser, linkedStudentId: e.target.value })
                    }
                    className="w-full border rounded px-3 py-2"
                  >
                    <option value="">-- Chọn sinh viên --</option>
                    {students.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.UserProfile?.full_name || s.email}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
              >
                ❌ Hủy
              </button>
              <button
                onClick={handleCreateUser}
                className="px-4 py-2 rounded bg-purple-600 text-white hover:bg-purple-700"
              >
                ✅ Tạo mới
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
