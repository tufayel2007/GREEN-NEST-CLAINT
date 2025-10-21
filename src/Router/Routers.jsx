// src/Routers/Routers.jsx

import React from "react";
import { createBrowserRouter } from "react-router-dom"; // ✅ always use react-router-dom
import HomeLayouts from "../HomeLayouts/HomeLayouts";
import Error from "../error";
import Home from "../Componaneas/Home";
import Plants from "../Componaneas/Plants";

const Routers = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayouts />,
    errorElement: <Error />, // ✅ comma added above!
    children: [
      {
        index: true,
        element: <Home></Home>,
      },
      {
        path: "/plants",
        element: <Plants></Plants>,
      },
    ],
  },
]);

export default Routers;
