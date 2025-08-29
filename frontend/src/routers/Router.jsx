import { createBrowserRouter, Navigate } from "react-router-dom";

// Layouts
import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../layouts/AuthLayout";
import AdminLayout from "../layouts/AdminLayout";

// Pages
import Home from "../pages/home/Home";
import Login from "../components/Login";
import Register from "../components/Register";
import HomeAdmin from "../pages/admin/HomeAdmin";
import DataKaryawan from "../pages/admin/DataKaryawan";
import JadwalKaryawan from "../pages/admin/JadwalKaryawan";

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
    ],
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <HomeAdmin />,
      },
      {
        path: "data-karyawan",
        element: <DataKaryawan />,
      },
      {
        path: "jadwal-karyawan",
        element: <JadwalKaryawan />,
      },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
    ],
  },
]);

export default router;
