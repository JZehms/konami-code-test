import React, { useId } from "react";
import PropTypes from "prop-types";

export default function Input({ value, onChange, type = "text", placeholder, id }) {
  const generateId = useId();
  const inputId = id || generateId;


  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="input"
      id={inputId}
      autoComplete="on"
    />
  );
}

Input.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  type: PropTypes.string,
  placeholder: PropTypes.string,
  id: PropTypes.string,
};
