import { useEffect, useState } from "react";
import { getRevokedTokens, revokeToken } from "../../services/securityApi";
import { Search, ShieldOff } from "lucide-react";

export default function SecurityPage() {
  const [tokens, setTokens] = useState([]);
  const [search, setSearch] = useState("");
  const [newToken, setNewToken] = useState("");
  const [filteredTokens, setFilteredTokens] = useState([]);
  const [selectedToken, setSelectedToken] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchTokens = async () => {
    try {
      const res = await getRevokedTokens();
      setTokens(res.data);
      setFilteredTokens(res.data);
    } catch (err) {
      console.error("❌ Không thể tải danh sách token:", err);
    }
  };

  useEffect(() => {
    fetchTokens();
  }, []);


  useEffect(() => {
    if (!search) setFilteredTokens(tokens);
    else {
      const lower = search.toLowerCase();
      setFilteredTokens(
        tokens.filter((t) => t.token.toLowerCase().includes(lower))
      );
    }
  }, [search, tokens]);


  const handleRevoke = async () => {
    if (!newToken.trim()) return alert("⚠️ Vui lòng nhập token cần thu hồi.");
    setLoading(true);
    try {
      await revokeToken(newToken.trim());
      alert("✅ Token đã bị thu hồi thành công.");
      setNewToken("");
      fetchTokens();
    } catch (err) {
      alert("❌ Lỗi khi thu hồi token: " + err.message);
    }
    setLoading(false);
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">🔐 Quản lý bảo mật & Token</h1>


      <div className="bg-white shadow rounded-lg p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">🛑 Thu hồi Token thủ công</h2>
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Nhập token cần thu hồi..."
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-red-500"
            value={newToken}
            onChange={(e) => setNewToken(e.target.value)}
          />
          <button
            onClick={handleRevoke}
            disabled={loading}
            className={`px-6 py-2 rounded-lg text-white font-semibold ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-red-600 hover:bg-red-700"
            }`}
          >
            {loading ? "⏳ Đang xử lý..." : "🚫 Thu hồi"}
          </button>
        </div>
      </div>

      <div className="flex items-center mb-6 bg-white shadow rounded-lg p-4">
        <Search className="text-gray-500 mr-2" />
        <input
          type="text"
          placeholder="🔎 Tìm kiếm token..."
          className="flex-1 outline-none text-gray-700"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>


      <div className="overflow-x-auto bg-white shadow rounded-lg">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
            <tr>
              <th className="px-6 py-3">🔑 Token</th>
              <th className="px-6 py-3">📅 Ngày thu hồi</th>
              <th className="px-6 py-3 text-right">🔍 Chi tiết</th>
            </tr>
          </thead>
          <tbody>
            {filteredTokens.length === 0 ? (
              <tr>
                <td colSpan="3" className="text-center py-6 text-gray-500">
                  📭 Không có token nào bị thu hồi.
                </td>
              </tr>
            ) : (
              filteredTokens.map((t) => (
                <tr key={t.token} className="border-b hover:bg-gray-50 transition">
                  <td className="px-6 py-4 font-mono text-xs truncate max-w-xs">
                    {t.token}
                  </td>
                  <td className="px-6 py-4">
                    {new Date(t.createdAt).toLocaleString("vi-VN")}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => setSelectedToken(t)}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs"
                    >
                      Xem
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>


      {selectedToken && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-lg p-6 relative">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <ShieldOff className="text-red-600" /> Chi tiết Token
            </h2>

            <div className="space-y-3 text-gray-700">
              <p>
                <strong>🔑 Token:</strong> {selectedToken.token}
              </p>
              <p>
                <strong>📅 Ngày thu hồi:</strong>{" "}
                {new Date(selectedToken.createdAt).toLocaleString("vi-VN")}
              </p>
              <p>
                <strong>📍 Ghi chú:</strong> Token này đã bị vô hiệu hóa và không thể sử dụng để truy cập hệ thống.
              </p>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setSelectedToken(null)}
                className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
