import React from "react";
import { Button as MuiButton } from "@mui/material";
import { Link } from "react-router-dom";

interface ButtonProps {
  type?: "primary" | "secondary" | "tertiary";
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
  to?: string;
}

const Button = ({
  type = "primary",
  children,
  className = "",
  onClick,
  to,
}: ButtonProps) => {
  const colors = {
    primary: {
      backgroundColor: "#F4CE14",
      color: "#000",
      "&:hover": {
        backgroundColor: "#e5bd00",
      },
    },
    secondary: {
      backgroundColor: "#495E57",
      color: "#fff",
      "&:hover": {
        backgroundColor: "#3b4a45",
      },
    },
    tertiary: {
      backgroundColor: "transparent",
      color: "#F4CE14",
      border: "1px solid #F4CE14",
      "&:hover": {
        backgroundColor: "#e5bd00",
        color: "#000",
      },
    },
  };

  return (
    <MuiButton
      className={className}
      onClick={onClick}
      variant="contained"
      component={to ? Link : "button"} // Use Link if `to` is provided
      to={to}
      sx={{
        fontWeight: "bold",
        padding: "10px 20px",
        borderRadius: "10px",
        textTransform: "none",
        ...colors[type],
      }}
    >
      {children}
    </MuiButton>
  );
};

export default Button;
