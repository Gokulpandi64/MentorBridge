// src/ui/molecules/FormField/FormField.tsx
import Form from "react-bootstrap/Form";
import {type ReactNode } from "react";

interface FormFieldProps {
  label: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}

export const FormField = ({ label, required, children, className = "" }: FormFieldProps) => (
  <Form.Group className={`flex-fill ${className}`}>
    <Form.Label className="fw-semibold text-secondary small mb-1">
      {label}
      {required && <span className="text-danger ms-1">*</span>}
    </Form.Label>
    {children}
  </Form.Group>
);