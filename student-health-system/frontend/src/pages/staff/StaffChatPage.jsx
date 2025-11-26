import { useEffect, useState } from "react";
import { getMessages, sendMessage, markAsRead } from "../../services/chatApi";
import { getAllStudents } from "../../services/staffApi";

export default function StaffChatPage() {
  const [receiverId, setReceiverId] = useState("");
  const [messages, setMessages] = useState([]);
  const [students, setStudents] = useState([]);
  const [content, setContent] = useState("");
  const [file, setFile] = useState(null);

  useEffect(() => {
    if (receiverId) {
      fetchMessages();
    }
  }, [receiverId]);

  useEffect(() => {
  getAllStudents().then((res) => setStudents(res.data)).catch(console.error);
}, []);


  const fetchMessages = async () => {
    const res = await getMessages(receiverId);
    setMessages(res.data);
  };

 const handleSend = async (e) => {
  e.preventDefault();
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
      <h1 className="text-2xl font-bold mb-4">💬 Tư vấn & Trao đổi</h1>

     
      <div className="mb-4">
  <label className="block mb-1 font-medium">👤 Chọn người nhận:</label>
  <select
    className="border p-2 rounded w-1/2"
    value={receiverId}
    onChange={(e) => setReceiverId(e.target.value)}
  >
    <option value="">-- Chọn sinh viên --</option>
    {students.map((s) => (
      <option key={s.id} value={s.id}>
        {s.email}
      </option>
    ))}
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
  <div className="mt-2">
    {/* Hiển thị hình ảnh nếu là file ảnh */}
    {msg.file_url.match(/\.(jpg|jpeg|png|gif)$/i) ? (
      <img
        src={msg.file_url}
        alt="attachment"
        className="max-w-xs rounded-lg mt-2 border"
      />
    ) : (
      <a
        href={msg.file_url}
        className="text-sm underline block mt-2 text-blue-600"
        target="_blank"
        rel="noopener noreferrer"
      >
        📎 Tệp đính kèm
      </a>
    )}
  </div>
)}

            <span className="text-xs text-gray-400 block mt-1">
              {new Date(msg.createdAt).toLocaleString()}
              {msg.is_read ? " ✅" : ""}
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
