// src/ui/atoms/Button/TableActionButton.tsx
import Button from "react-bootstrap/Button";
import { type ReactNode } from "react";

interface TableActionButtonProps {
  icon: ReactNode;
  children: ReactNode;
  variant?: string;
  onClick?: () => void;
  size?: "sm";
}

export const TableActionButton = ({ 
  icon, 
  children, 
  variant = "outline-primary", 
  onClick,
  size = "sm"
}: TableActionButtonProps) => (
  <Button
    variant={variant}
    size={size}
    onClick={onClick}
    className="d-flex align-items-center gap-1 px-3"
    style={{ borderRadius: '6px' }}
  >
    {icon}
    {children}
  </Button>
);