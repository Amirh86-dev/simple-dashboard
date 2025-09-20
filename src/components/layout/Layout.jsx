import React from "react";
import Navbar from "../navbar/Navbar";
import Sidebar from "../sidebar/Sidebar";
import "./layout.css";

const Layout = ({ children }) => {
  return (
    <>
      <Navbar />
      <div className="layoutMainContent">
        <Sidebar />
        <div className="layoutContent">{children}</div>
      </div>
    </>
  );
};

export default Layout;
