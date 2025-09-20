import React from "react";
import "./sidebar.css";
import SidebarMenu from "./SidebarMenu";
import menuList from "../../utility/slidebarData";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebarWrapper">
        {menuList.map((listItem) => (
          <SidebarMenu key={listItem.id} {...listItem} />
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
