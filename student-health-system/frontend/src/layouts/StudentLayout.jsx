import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { Outlet } from "react-router-dom";

export default function StudentLayout() {
  return (
    <div className="flex">
      <Sidebar />

    
      <div className="flex-1 ml-64 bg-gray-50 min-h-screen">
        <Topbar />
        <main className="pt-20 px-8 pb-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
