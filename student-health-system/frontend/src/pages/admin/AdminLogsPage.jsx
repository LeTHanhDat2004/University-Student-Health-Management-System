import { useEffect, useState } from "react";
import { getAdminLogs } from "../../services/adminApi";
import { Search } from "lucide-react";

export default function AdminLogsPage() {
  const [logs, setLogs] = useState([]);
  const [filteredLogs, setFilteredLogs] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedLog, setSelectedLog] = useState(null);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await getAdminLogs();
        setLogs(res.data);
        setFilteredLogs(res.data);
      } catch (err) {
        console.error("❌ Không thể tải nhật ký:", err);
      }
    };
    fetchLogs();
  }, []);


  useEffect(() => {
    if (search.trim() === "") {
      setFilteredLogs(logs);
    } else {
      const lower = search.toLowerCase();
      setFilteredLogs(
        logs.filter(
          (log) =>
            log.action_type.toLowerCase().includes(lower) ||
            (log.target_type && log.target_type.toLowerCase().includes(lower)) ||
            (log.note && log.note.toLowerCase().includes(lower))
        )
      );
    }
  }, [search, logs]);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">📜 Nhật ký hoạt động hệ thống</h1>


      <div className="flex items-center mb-6 bg-white shadow rounded-lg p-4">
        <Search className="text-gray-500 mr-2" />
        <input
          type="text"
          placeholder="Tìm kiếm hành động, đối tượng, ghi chú..."
          className="flex-1 outline-none text-gray-700"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

    
      <div className="overflow-x-auto bg-white shadow rounded-lg">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
            <tr>
              <th className="px-6 py-3">🆔 ID</th>
              <th className="px-6 py-3">👤 Admin</th>
              <th className="px-6 py-3">⚙️ Hành động</th>
              <th className="px-6 py-3">🎯 Đối tượng</th>
              <th className="px-6 py-3">📅 Thời gian</th>
              <th className="px-6 py-3 text-right">🔍 Chi tiết</th>
            </tr>
          </thead>
          <tbody>
            {filteredLogs.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center py-6 text-gray-500">
                  📭 Không có bản ghi phù hợp.
                </td>
              </tr>
            ) : (
              filteredLogs.map((log) => (
                <tr
                  key={log.id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="px-6 py-4 font-mono text-xs">{log.id}</td>
                  <td className="px-6 py-4">{log.admin?.email || "—"}</td>
                  <td className="px-6 py-4">{log.action_type}</td>
                  <td className="px-6 py-4">
                    {log.target_type || "—"} {log.target_id && `(${log.target_id})`}
                  </td>
                  <td className="px-6 py-4">
                    {new Date(log.createdAt).toLocaleString("vi-VN")}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => setSelectedLog(log)}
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


      {selectedLog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-lg p-6 relative">
            <h2 className="text-xl font-bold mb-4">📋 Chi tiết hoạt động</h2>

            <div className="space-y-3 text-gray-700">
              <p><strong>🆔 ID:</strong> {selectedLog.id}</p>
              <p><strong>👤 Admin:</strong> {selectedLog.admin?.email}</p>
              <p><strong>⚙️ Hành động:</strong> {selectedLog.action_type}</p>
              <p><strong>🎯 Đối tượng:</strong> {selectedLog.target_type || "—"}</p>
              <p><strong>📍 ID đối tượng:</strong> {selectedLog.target_id || "—"}</p>
              <p><strong>📝 Ghi chú:</strong> {selectedLog.note || "Không có ghi chú"}</p>
              <p><strong>📅 Thời gian:</strong> {new Date(selectedLog.createdAt).toLocaleString("vi-VN")}</p>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setSelectedLog(null)}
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
