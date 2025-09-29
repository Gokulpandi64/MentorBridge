import type { JSX } from "react";

// src/types/recruiter.ts
export interface Recruiter {
  id: number;
  name: string;
  primaryEmail: string;
  secondaryEmail?: string;
  companyName: string;
  phoneNumber: string;
  mobileNumber: string;
  jobRoles: string;
  industry: string;
  location: string;
}

// Add this type for form fields
export type RecruiterField = keyof Recruiter;

// Add this interface for form field configuration
export interface FormFieldConfig {
  label: string;
  key: RecruiterField;
  type: string;
  placeholder: string;
  required?: boolean;
  icon: JSX.Element;
}