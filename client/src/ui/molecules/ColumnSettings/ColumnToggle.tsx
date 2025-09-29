// src/ui/molecules/ColumnSettings/ColumnToggle.tsx
import Form from "react-bootstrap/Form";
import {type ReactNode } from "react";

interface ColumnToggleProps {
  id: string;
  label: ReactNode;
  checked: boolean;
  onChange: () => void;
}

export const ColumnToggle = ({ id, label, checked, onChange }: ColumnToggleProps) => (
  <div className="border rounded p-3">
    <Form.Check 
      type="checkbox"
      id={id}
      label={label}
      checked={checked}
      onChange={onChange}
    />
  </div>
);