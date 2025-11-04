import SidebarAdmin from "../components/admin/SidebarAdmin";
import TopbarAdmin from "../components/admin/TopbarAdmin";
import { Outlet } from "react-router-dom";

export default function AdminLayout() {
  return (
    <div className="flex">

      <SidebarAdmin />

      <div className="flex-1 ml-64 bg-gray-50 min-h-screen">
        <TopbarAdmin />
        <main className="pt-20 px-8 pb-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
