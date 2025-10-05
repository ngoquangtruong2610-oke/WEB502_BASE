import React from "react";

type ButtonProps = {
  label: string;
  color?: React.CSSProperties["backgroundColor"];
  onClick?: () => void;
};

const Button: React.FC<ButtonProps> = ({ label, color = "blue", onClick }) => {
  return (
    <button
      style={{
        backgroundColor: color,
        padding: "8px 16px",
        borderRadius: "6px",
        color: "white",
        border: "none",
        cursor: "pointer",
        margin: "4px",
      }}
      onClick={onClick}
    >
      {label}
    </button>
  );
};

export default Button;
