// src/layouts/StaffLayout.jsx
import SidebarStaff from "../components/staff/SidebarStaff";
import TopbarStaff from "../components/staff/TopbarStaff";
import { Outlet } from "react-router-dom";

export default function StaffLayout() {
  return (
    <div className="flex">

      <SidebarStaff />


      <div className="flex-1 ml-64 bg-gray-50 min-h-screen">
        <TopbarStaff />
        <main className="pt-20 px-8 pb-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
