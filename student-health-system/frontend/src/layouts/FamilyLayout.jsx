import SidebarFamily from "../components/family/SidebarFamily";
import TopbarFamily from "../components/family/TopbarFamily";
import { Outlet } from "react-router-dom";

export default function FamilyLayout() {
  return (
    <div className="flex">
      <SidebarFamily />
      <div className="flex-1 ml-64 bg-gray-50 min-h-screen">
        <TopbarFamily />
        <main className="pt-20 px-8 pb-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
