// src/ui/atoms/Badge/CountBadge.tsx
import { Badge } from "react-bootstrap";

interface CountBadgeProps {
  count: number;
  label: string;
  bg?: string;
  text?: string;
}

export const CountBadge = ({ 
  count, 
  label, 
  bg = "light", 
  text = "dark" 
}: CountBadgeProps) => (
  <Badge bg={bg} text={text} className="px-3 py-2 fs-6 fw-normal border">
    {label}: <span className="fw-bold">{count}</span>
  </Badge>
);