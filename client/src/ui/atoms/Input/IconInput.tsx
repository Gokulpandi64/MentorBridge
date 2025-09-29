// src/ui/atoms/Input/IconInput.tsx
import Form from "react-bootstrap/Form";
import { type ReactNode } from "react";

interface IconInputProps {
  icon?: ReactNode;
  type: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  className?: string;
}

export const IconInput = ({ 
  icon, 
  type, 
  placeholder, 
  value, 
  onChange, 
  required,
  className = ""
}: IconInputProps) => (
  <div className="position-relative">
    {icon && (
      <div 
        className="position-absolute text-muted" 
        style={{ left: '12px', top: '50%', transform: 'translateY(-50%)', zIndex: 10 }} 
      >
        {icon}
      </div>
    )}
    <Form.Control
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      required={required}
      className={`border-2 shadow-sm ${className}`}
      style={{ 
        paddingLeft: icon ? '40px' : '12px',
        borderRadius: '8px',
        transition: 'all 0.2s'
      }}
    />
  </div>
);