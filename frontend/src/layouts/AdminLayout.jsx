import { useState } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom"; // ✅ pakai useNavigate
import {
  FaBars,
  FaTimes,
  FaHome,
  FaChartBar,
  FaSignOutAlt,
} from "react-icons/fa";
import { SlCalender } from "react-icons/sl";

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate(); // ✅ inisialisasi navigate

  const handleLogout = () => {
    // hapus data login dari localStorage
    localStorage.removeItem("role");
    localStorage.removeItem("user");

    // arahkan ke login
    navigate("/login");
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 transform bg-white shadow-lg transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-bold">My Dashboard</h2>
          <button className="lg:hidden" onClick={() => setSidebarOpen(false)}>
            <FaTimes size={24} />
          </button>
        </div>

        <nav className="p-4 space-y-2">
          <NavLink
            to="/admin"
            end
            className={({ isActive }) =>
              `flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 ${
                isActive ? "bg-gray-200 font-semibold" : ""
              }`
            }
          >
            <FaHome size={20} />
            <span>Home</span>
          </NavLink>

          <NavLink
            to="/admin/data-karyawan"
            className={({ isActive }) =>
              `flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 ${
                isActive ? "bg-gray-200 font-semibold" : ""
              }`
            }
          >
            <FaChartBar size={20} />
            <span>Data Karyawan</span>
          </NavLink>

          <NavLink
            to="/admin/jadwal-karyawan"
            className={({ isActive }) =>
              `flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 ${
                isActive ? "bg-gray-200 font-semibold" : ""
              }`
            }
          >
            <SlCalender size={20} />
            <span>Jadwal Karyawan</span>
          </NavLink>
        </nav>

        {/* Logout */}
        <div className="absolute bottom-4 left-0 w-full px-4">
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 text-red-600 w-full"
          >
            <FaSignOutAlt size={20} />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col flex-1">
        {/* Header mobile */}
        <header className="flex items-center justify-between bg-white p-4 shadow-md lg:hidden">
          <button onClick={() => setSidebarOpen(true)}>
            <FaBars size={24} />
          </button>
          <h1 className="text-lg font-semibold">Dashboard</h1>
        </header>

        {/* Outlet untuk render halaman */}
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
