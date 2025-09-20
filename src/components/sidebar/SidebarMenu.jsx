import React from "react";
import "./sidebar.css";
import { Link, useLocation } from "react-router";

const SidebarMenu = ({ title, items }) => {
  const location = useLocation();

  return (
    <>
      <div className="sidebarMenu">
        <h3 className="sidebarTitle">{title}</h3>
        <ul className="sidebarList">
          {items.map((item) => (
            <Link key={item.id} to={item.link}>
              <li
                className={
                  location.pathname === item.link
                    ? "sidebarListItem active"
                    : "sidebarListItem"
                }
              >
                {item.icon}
                <span className="itemText">{item.text}</span>
              </li>
            </Link>
          ))}
        </ul>
      </div>
    </>
  );
};

export default SidebarMenu;
