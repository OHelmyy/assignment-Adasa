import React from "react";

import { Outlet } from "react-router-dom";
import Footer from "./Footer.jsx";
import Navbar from "./Navbar.jsx";

export default function Layout() {
  return (
    <>
      <Navbar />
      <main className="bg-[#0a0a0a]">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
