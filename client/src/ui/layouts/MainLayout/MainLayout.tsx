// src/ui/layouts/MainLayout/MainLayout.tsx
import { type ReactNode } from "react";

interface MainLayoutProps {
  children: ReactNode;
  className?: string;
}

export const MainLayout = ({ children, className = "" }: MainLayoutProps) => (
  <div className={`min-vh-100 bg-light ${className}`}>
    {children}
  </div>
);