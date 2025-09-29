// src/ui/atoms/Button/IconButton.tsx
import Button from "react-bootstrap/Button";
import { type ReactNode } from "react";

interface IconButtonProps {
  icon: ReactNode;
  children: ReactNode;
  variant?: string;
  onClick?: () => void;
  className?: string;
  size?: "sm" | "lg";
  type?: "button" | "submit" | "reset";
}

export const IconButton = ({ 
  icon, 
  children, 
  variant = "primary", 
  onClick, 
  className = "", 
  size,
  type = "button"
}: IconButtonProps) => (
  <Button
    variant={variant}
    onClick={onClick}
    className={`d-flex align-items-center gap-2 ${className}`}
    size={size}
    type={type}
    style={{ borderRadius: '8px' }}
  >
    {icon}
    {children}
  </Button>
);