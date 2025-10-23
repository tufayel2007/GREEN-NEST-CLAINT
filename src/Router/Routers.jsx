// src/Routers/Routers.jsx
import React from "react";
import { createBrowserRouter } from "react-router-dom";
import HomeLayouts from "../HomeLayouts/HomeLayouts";
import Error from "../Error";
import Home from "../Componaneas/Home";
import Plants from "../Componaneas/Plants";

import Register from "../Register/Register";

import Profile from "../My Profile/Profile";
import Login from "../Componaneas/Login";
import DetalUi from "../Componaneas/DetalUi";
import ForgotPassword from "../ForgotPassword";

const homeDataLoader = async () => {
  const res = await fetch("/TreeData.json");
  if (!res.ok) {
    throw new Error("Failed to load Tree Data");
  }
  const data = await res.json();
  return data;
};

const detalUiLoader = async ({ params }) => {
  const res = await fetch("/TreeData.json");
  if (!res.ok) {
    throw new Error("Failed to load Tree Data");
  }
  const data = await res.json();

  // plantId প্যারাম পাওয়া যাবে params থেকে
  const plantId = params.plantId;

  // ফিল্টার করা ডাটা
  const filteredPlant = data.find((p) => p.plantId.toString() === plantId);

  if (!filteredPlant) {
    throw new Error("Plant not found");
  }

  return filteredPlant;
};
const Routers = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayouts />,
    errorElement: <Error />,
    children: [
      {
        index: true,
        element: <Home />,
        loader: homeDataLoader,
      },
      {
        path: "/plants",
        element: <Plants />,
      },
      {
        path: "/profile",
        element: <Profile></Profile>,
      },

      {
        path: "/login",
        element: <Login></Login>,
      },
      {
        path: "/register",
        element: <Register></Register>,
      },
      {
        path: "/DetalUi/:plantId",
        element: <DetalUi></DetalUi>,
        loader: detalUiLoader,
      },
      {
        path: "/forgot-password",
        element: <ForgotPassword />,
      },
    ],
  },
]);

export default Routers;
