import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { useState, useEffect } from "react";

import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import Layout from "./components/Layout";
import HomePage from "./pages/Hompage";
import OwnerPage from "./pages/OwnerPage";
import AdminTable from "./components/AdminTable";
import UserTable from "./components/UserTable";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "owner", element: <OwnerPage /> },
      { path: "/home", element: <UserTable /> },
      { path: "/admin", element: <AdminTable /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
