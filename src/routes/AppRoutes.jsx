import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import AuthLayout from "../layouts/AuthLayout";
import LoginPage from "../pages/LoginPages";
import RegisterPage from "../pages/RegisterPage";
import MainLayout from "../layouts/MainLayout";

const AppRoutes = () => {
  let router = createBrowserRouter([
    {
      path: "/",
      element: <AuthLayout />,
      children:[
        {
            path:"",
            element:<LoginPage/>
        },
        {
            path:"register",
            element:<RegisterPage/>
        }
      ]
    },
    {
        path:"/trendora",
        element:<MainLayout/>
    }
  ]);

  return <RouterProvider router={router} />;
};

export default AppRoutes;
