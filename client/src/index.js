import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import Hero from "./components/Hero";
import AddNewDesk from "./components/AddNewDesk";
import SignupForm from "./components/Signup";
import LogInForm from "./components/Login";

// Router configuration
const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <Hero />, // Home page
  },
  {
    path: "/add-your-desk",
    element: <AddNewDesk />, // Add desk page
  },
  {
    path: "/signup",
    element: <SignupForm />,
  },
  {
    path: "/login",
    element: <LogInForm />,
  },
]);

// Render
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={appRouter} />);
