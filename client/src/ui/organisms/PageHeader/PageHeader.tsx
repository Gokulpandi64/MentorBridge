// src/ui/organisms/PageHeader/PageHeader.tsx
import { FaUsers } from "react-icons/fa";
import { type ReactNode } from "react";
import { CountBadge } from "../../atoms/Badge/CountBadge";
import { IconContainer } from "../../atoms/Icon/IconContainer";

interface PageHeaderProps {
  title: string;
  description: string;
  count: number;
  actionButton: ReactNode;
}

export const PageHeader = ({ 
  title, 
  description, 
  count, 
  actionButton 
}: PageHeaderProps) => (
  <div className="bg-white shadow-sm border-bottom sticky-top">
    <div className="container-fluid py-4 px-4">
      <div className="d-flex justify-content-between align-items-center">
        <div>
          <div className="d-flex align-items-center gap-3">
            <IconContainer 
              icon={<FaUsers className="text-white fs-4" />}
              bg="primary"
              size={50}
            />
            <div>
              <h2 className="mb-1 fw-bold">{title}</h2>
              <p className="text-muted mb-0 small">{description}</p>
            </div>
          </div>
        </div>
        <div className="d-flex align-items-center gap-3">
          <CountBadge count={count} label="Total" />
          {actionButton}
        </div>
      </div>
    </div>
  </div>
);