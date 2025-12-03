import { useEffect, useState } from "react";
import { getMessages, sendMessage } from "../services/chatApi";

export default function StudentChatPage() {
  const [staffs, setStaffs] = useState([]);
  const [receiverId, setReceiverId] = useState("");
  const [messages, setMessages] = useState([]);
  const [content, setContent] = useState("");
  const [file, setFile] = useState(null);

  useEffect(() => {
    // 🧩 Lấy danh sách nhân viên để học sinh chọn người chat
    const fetchStaffs = async () => {
      try {
        const res = await fetch("http://localhost:3001/api/staff/list", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        const data = await res.json();
        setStaffs(data);
      } catch (error) {
        console.error("❌ Lỗi tải danh sách nhân viên:", error);
      }
    };
    fetchStaffs();
  }, []);

  useEffect(() => {
    if (receiverId) fetchMessages();
  }, [receiverId]);

  const fetchMessages = async () => {
    try {
      const res = await getMessages(receiverId);
      setMessages(res.data);
    } catch (err) {
      console.error("❌ Lỗi tải tin nhắn:", err);
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!receiverId) return alert("Vui lòng chọn nhân viên!");
    const formData = new FormData();
    formData.append("receiver_id", receiverId);
    formData.append("content", content);
    if (file) formData.append("file", file);

    try {
      await sendMessage(formData);
      setContent("");
      setFile(null);
      fetchMessages();
    } catch (err) {
      console.error("❌ Lỗi gửi tin nhắn:", err);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">💬 Trao đổi với nhân viên y tế</h1>

      <div className="mb-4">
        <label className="block mb-1 font-medium">👩‍⚕️ Chọn nhân viên y tế:</label>
        <select
          className="border p-2 rounded w-1/2"
          value={receiverId}
          onChange={(e) => setReceiverId(e.target.value)}
        >
          <option value="">-- Chọn nhân viên --</option>
          {Array.isArray(staffs) && staffs.length > 0 ? (
  staffs.map((s) => (
    <option key={s.id} value={s.id}>
      {s.email}
    </option>
  ))
) : (
  <option>Không có nhân viên nào</option>
)}

        </select>
      </div>

      <div className="border rounded-lg p-4 h-[500px] overflow-y-auto bg-white shadow">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`mb-3 p-3 rounded-lg max-w-[70%] ${
              msg.sender_id === receiverId
                ? "bg-gray-200 text-left"
                : "bg-blue-500 text-white ml-auto text-right"
            }`}
          >
            {msg.content && <p>{msg.content}</p>}
            {msg.file_url && (
              <img
                src={msg.file_url}
                alt="attachment"
                className="max-w-xs rounded-lg mt-2 border"
              />
            )}
            <span className="text-xs text-gray-400 block mt-1">
              {new Date(msg.createdAt).toLocaleString()}
            </span>
          </div>
        ))}
      </div>

      <form onSubmit={handleSend} className="mt-4 flex gap-2">
        <input
          type="text"
          placeholder="Nhập tin nhắn..."
          className="flex-1 border rounded-lg p-2"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="border rounded-lg p-2"
        />
        <button
          type="submit"
          className="bg-green-600 text-white px-4 rounded-lg hover:bg-green-700"
        >
          📤 Gửi
        </button>
      </form>
    </div>
  );
}
