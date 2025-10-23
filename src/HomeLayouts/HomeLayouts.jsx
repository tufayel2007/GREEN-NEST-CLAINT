import React from "react";
import Navbar from "../Navbar";
import { Outlet } from "react-router";

import Login from "../Componaneas/Login";
import Footer from "../Footer/Footer";

const HomeLayouts = () => {
  return (
    <div>
      <header>
        <Navbar></Navbar>
        <Outlet></Outlet>
        <Footer></Footer>
      </header>
    </div>
  );
};

export default HomeLayouts;
