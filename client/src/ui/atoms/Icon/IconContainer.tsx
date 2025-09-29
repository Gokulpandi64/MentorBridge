// src/ui/atoms/Icon/IconContainer.tsx
import { type ReactNode } from "react";

interface IconContainerProps {
  icon: ReactNode;
  bg?: string;
  size?: number;
  className?: string;
}

export const IconContainer = ({ 
  icon, 
  bg = "primary", 
  size = 50,
  className = ""
}: IconContainerProps) => (
  <div 
    className={`bg-${bg} rounded-circle d-flex align-items-center justify-content-center ${className}`}
    style={{ width: `${size}px`, height: `${size}px` }}
  >
    {icon}
  </div>
);