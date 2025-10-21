import React from "react";
import Navbar from "../Navbar";
import { Outlet } from "react-router";
import Footer from "../Foter/Footer";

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
