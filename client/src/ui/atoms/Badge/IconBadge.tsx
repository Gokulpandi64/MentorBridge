// src/ui/atoms/Badge/IconBadge.tsx
import { Badge } from "react-bootstrap";
import { type ReactNode } from "react";

interface IconBadgeProps {
  icon: ReactNode;
  children: ReactNode;
  bg?: string;
  className?: string;
}

export const IconBadge = ({ 
  icon, 
  children, 
  bg = "info",
  className = ""
}: IconBadgeProps) => (
  <Badge bg={bg} className={`px-2 py-1 fw-normal d-inline-flex align-items-center gap-1 ${className}`}>
    {icon}
    {children}
  </Badge>
);