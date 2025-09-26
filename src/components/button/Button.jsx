import React from "react";
import second from './button.css'

const Button = ({ type, children }) => {
  return <button className={"leftWidgetBtn" + " " + type}>{children}</button>;
};

export default Button;
