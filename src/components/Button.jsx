import React from "react";
import PropTypes from "prop-types";
import './LoginButton.css';

export default function Button({ onClick, children, type = "button" }) {
  return (
    <button type={type} onClick={onClick} className="loginBtn">
      {children}
    </button>
  );
}

Button.propTypes = {
  onClick: PropTypes.func.isRequired,
  children: PropTypes.node.isRequired,
  type: PropTypes.string,
};