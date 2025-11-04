import { useState } from "react";
import { toast } from "react-hot-toast";
import api from "../services/api";

export default function HealthDeclarationPage() {
  const [form, setForm] = useState({ bmi: "", temperature: "", symptoms: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/students/health-declaration", form);
      toast.success("📨 Khai báo thành công!");
      setForm({ bmi: "", temperature: "", symptoms: "" });
    } catch (err) {
      toast.error("❌ Gửi khai báo thất bại!");
    }
    setLoading(false);
  };

  const handleSendSOS = async () => {
    if (!confirm("🚨 Bạn có chắc muốn gửi tín hiệu SOS khẩn cấp?")) return;
    try {
      await api.post("/students/sos");
      toast.success("🚨 SOS đã được gửi tới đội y tế!");
    } catch (err) {
      toast.error("❌ Không thể gửi SOS!");
    }
  };

  return (
    <div className="p-10 max-w-2xl mx-auto bg-gradient-to-b from-blue-50 to-white rounded-2xl shadow-lg">
      <h1 className="text-4xl font-bold mb-8 text-center text-blue-700">
        📑 Khai báo y tế định kỳ
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 bg-white p-8 rounded-2xl shadow-md border border-blue-200"
      >
        <div>
          <label className="block text-lg font-semibold text-gray-700 mb-2">
            ⚖️ BMI (Chỉ số khối cơ thể)
          </label>
          <input
            type="number"
            step="0.1"
            name="bmi"
            value={form.bmi}
            onChange={handleChange}
            required
            className="w-full border-2 border-blue-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 p-3 rounded-lg text-gray-800 text-lg"
            placeholder="Nhập BMI của bạn..."
          />
        </div>

        <div>
          <label className="block text-lg font-semibold text-gray-700 mb-2">
            🌡️ Nhiệt độ cơ thể (°C)
          </label>
          <input
            type="number"
            step="0.1"
            name="temperature"
            value={form.temperature}
            onChange={handleChange}
            required
            className="w-full border-2 border-blue-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 p-3 rounded-lg text-gray-800 text-lg"
            placeholder="VD: 36.5"
          />
        </div>

        <div>
          <label className="block text-lg font-semibold text-gray-700 mb-2">
            🤧 Triệu chứng (nếu có)
          </label>
          <textarea
            name="symptoms"
            value={form.symptoms}
            onChange={handleChange}
            className="w-full border-2 border-blue-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 p-3 rounded-lg text-gray-800 text-lg min-h-[100px]"
            placeholder="VD: Ho, sốt, đau họng..."
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 text-lg font-semibold rounded-lg transition-all duration-200 ${
            loading
              ? "bg-blue-300 text-white cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg"
          }`}
        >
          {loading ? "⏳ Đang gửi..." : "📨 Gửi khai báo"}
        </button>
      </form>

      <div className="mt-10 text-center">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          🚨 Trong trường hợp khẩn cấp
        </h2>
        <button
          onClick={handleSendSOS}
          className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white text-lg font-bold rounded-full shadow-lg transition-all duration-200 hover:scale-105"
        >
          🚨 GỬI SOS NGAY
        </button>
      </div>
    </div>
  );
}
