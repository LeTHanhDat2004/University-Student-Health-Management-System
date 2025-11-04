import { useAuth } from "../../hooks/useAuth";

export default function TopbarFamily() {
  const { user } = useAuth();
  return (
    <header className="h-16 bg-white shadow flex items-center justify-between px-6 fixed top-0 left-64 right-0 z-40">
      <h1 className="text-2xl font-semibold text-purple-700">👨‍👩‍👦 Family Dashboard</h1>
      <div className="text-right">
        <p className="text-sm font-semibold">{user?.profile?.full_name || "Phụ huynh"}</p>
        <p className="text-xs text-gray-500">{user?.email}</p>
      </div>
    </header>
  );
}
