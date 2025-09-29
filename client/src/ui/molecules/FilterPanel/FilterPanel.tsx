// src/ui/molecules/FilterPanel/FilterPanel.tsx
import { Form, Button } from "react-bootstrap";
import { FaTimes } from "react-icons/fa";
import {type ReactNode } from "react";

interface FilterPanelProps {
  label: string;
  icon: ReactNode;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  onClear?: () => void;
}

export const FilterPanel = ({ 
  label, 
  icon, 
  value, 
  options, 
  onChange,
  onClear 
}: FilterPanelProps) => (
  <div>
    <Form.Label className="fw-semibold mb-3 d-flex align-items-center gap-2">
      {icon}
      {label}
    </Form.Label>
    <Form.Select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{ borderRadius: '8px' }}
    >
      <option value="">All {label}s</option>
      {options.map(option => (
        <option key={option} value={option}>{option}</option>
      ))}
    </Form.Select>
    {value && onClear && (
      <Button
        variant="outline-secondary"
        onClick={onClear}
        className="w-100 mt-2 d-flex align-items-center justify-content-center gap-2"
        style={{ borderRadius: '8px' }}
        size="sm"
      >
        <FaTimes />
        Clear {label} Filter
      </Button>
    )}
  </div>
);