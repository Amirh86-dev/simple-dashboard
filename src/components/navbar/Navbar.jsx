import React from "react";
import "./navbar.css";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import LanguageIcon from "@mui/icons-material/Language";
import SettingsIcon from "@mui/icons-material/Settings";
import Avatar from "@mui/material/Avatar";

const Navbar = () => {
  return (
    <div className="navbar" sx={{ boxShadow: 3 }}>
      <div className="navbarWrapper">
        <div className="navbarLeftSection">
          <span className="logo">kafachi</span>
        </div>
        <div className="navbarRightSection">
          <div className="navbarNotifications navbarIconContainer">
            <NotificationsNoneIcon />
            <span className="topIconBadge">2</span>
          </div>
          <div className="navbarLanguage navbarIconContainer">
            <LanguageIcon />
            <span className="topIconBadge">2</span>
          </div>
          <div className="navbarSettings navbarIconContainer">
            <SettingsIcon />
          </div>
          <div className="navbarProfile">
            <Avatar sx={{ bgcolor: "warning.main",cursor: "pointer" }}>N</Avatar>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
