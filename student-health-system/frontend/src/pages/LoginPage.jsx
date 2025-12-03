import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setSuccess(false);

    try {
      await login(formData.email, formData.password);
      setSuccess(true);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Đăng nhập thất bại. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-100 via-blue-200 to-blue-400">
      {/* Khối container chính */}
      <div className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-md transition-all duration-300 hover:shadow-blue-300">
        {/* Logo + tiêu đề */}
        <div className="flex flex-col items-center mb-8">
          <div className="bg-blue-600 w-16 h-16 flex items-center justify-center rounded-full text-white text-3xl shadow-md">
            🏥
          </div>
          <p className="mt-4 text-lg font-semibold text-blue-700">
            Chào mừng trở lại
          </p>
          <p className="text-sm text-gray-500 mt-1 text-center">
            Đăng nhập để truy cập hệ thống sức khỏe sinh viên
          </p>
        </div>

        {/* Hiển thị lỗi hoặc thông báo */}
        {error && <p className="text-red-500 text-center mb-4 font-medium">{error}</p>}
        {success && (
          <p className="text-green-600 text-center mb-4 font-medium animate-pulse">
            ✅ Đăng nhập thành công! Đang chuyển hướng...
          </p>
        )}

        {/* Form đăng nhập */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              📧 Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="example@student.edu.vn"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              🔑 Mật khẩu
            </label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 text-lg font-semibold rounded-lg transition-all duration-200 shadow-md ${
              loading
                ? "bg-blue-300 text-white cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 text-white hover:shadow-lg"
            }`}
          >
            {loading ? "⏳ Đang đăng nhập..." : "🚪 Đăng nhập"}
          </button>
        </form>

        {/* Link đăng ký */}
        <p className="text-center text-sm text-gray-600 mt-6">
          Chưa có tài khoản?{" "}
          <Link
            to="/register"
            className="text-blue-600 font-medium hover:underline hover:text-blue-800"
          >
            Đăng ký ngay
          </Link>
        </p>

        {/* Footer nhỏ */}
        <p className="text-center text-xs text-gray-400 mt-6">
          © 2025 Student Health System – Smart Health Network
        </p>
      </div>
    </div>
  );
}
