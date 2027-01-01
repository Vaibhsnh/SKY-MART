import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import LoginPage from "../pages/LoginPages";
import RegisterPage from "../pages/RegisterPage";
import MainLayout from "../layouts/MainLayout";
import ProtectedRoutes from "./ProtectedRoutes";
import PublicRoute from "./PublicRoute";
import HomePage from "../components/HomePage";
import MensPage from "../pages/MensPage";
import WomenPage from "../pages/WomenPage";
import CollectionsPage from "../pages/CollectionsPage";
import UserAccountUI from "../components/UserAccountUI";
import MyCartUI from "../components/MyCartUI";

const AppRoutes = () => {
  let router = createBrowserRouter([
    {
      path: "/",
      element: <PublicRoute />,
      children: [
        {
          path: "",
          element: <LoginPage />,
        },
        {
          path: "register",
          element: <RegisterPage />,
        },
      ],
    },
    {
      path: "/trendora",
      element: <ProtectedRoutes />,
      children: [
        {
          path: "",
          element: <MainLayout />,
          children: [
            {
              path: "",
              element: <HomePage />,
            },
            {
              path: "/trendora/men",
              element: <MensPage />,
            },
            {
              path: "/trendora/women",
              element: <WomenPage />,
            },
            {
              path: "/trendora/collections",
              element: <CollectionsPage />,
            },
            {
              path: "/trendora/myaccount",
              element: <UserAccountUI />,
            },
             {
              path: "/trendora/mycart",
              element: <MyCartUI />,
            },
          ],
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRoutes;
