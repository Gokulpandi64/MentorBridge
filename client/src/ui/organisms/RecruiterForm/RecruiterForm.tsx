// src/ui/organisms/RecruiterForm/RecruiterForm.tsx
import { Offcanvas, Form, Row, Col } from "react-bootstrap";
import { useEffect, useState } from "react";
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaBuilding, FaBriefcase, FaIndustry, FaSave, FaTimes } from "react-icons/fa";
import { type Recruiter, type RecruiterField, type FormFieldConfig } from "../../../types/recruiter";
import { IconButton } from "../../atoms/Button/IconButton";
import { FormField } from "../../molecules/FormField/FormField";
import { IconInput } from "../../atoms/Input/IconInput";
import { IconContainer } from "../../atoms/Icon/IconContainer";

interface RecruiterFormProps {
  show: boolean;
  onHide: () => void;
  recruiter: Recruiter | null;
  onSave: (recruiter: Recruiter) => void;
}

export const RecruiterForm = ({
  show,
  onHide,
  recruiter,
  onSave
}: RecruiterFormProps) => {
  const emptyRecruiter: Recruiter = {
    id: 0,
    name: "",
    primaryEmail: "",
    secondaryEmail: "",
    companyName: "",
    phoneNumber: "",
    mobileNumber: "",
    jobRoles: "",
    industry: "",
    location: "",
  };

  const [form, setForm] = useState<Recruiter>(emptyRecruiter);

  useEffect(() => {
    if (show) {
      setForm(recruiter ?? emptyRecruiter);
    }
  }, [recruiter, show]);

  const handleChange = (field: RecruiterField, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    onSave(form);
    onHide();
  };

  // Define form rows with proper typing
  const formRows: {
    fields: FormFieldConfig[];
  }[] = [
    {
      fields: [{ 
        label: "Full Name", 
        key: "name", 
        type: "text", 
        placeholder: "Enter recruiter's full name", 
        required: true,
        icon: <FaUser />
      }],
    },
    {
      fields: [
        { label: "Primary Email", key: "primaryEmail", type: "email", placeholder: "primary@company.com", required: true, icon: <FaEnvelope /> },
        { label: "Secondary Email", key: "secondaryEmail", type: "email", placeholder: "secondary@company.com (optional)", icon: <FaEnvelope /> },
      ],
    },
    {
      fields: [
        { label: "Phone Number", key: "phoneNumber", type: "text", placeholder: "+1 (555) 000-0000", required: true, icon: <FaPhone /> },
        { label: "Mobile Number", key: "mobileNumber", type: "text", placeholder: "+1 (555) 000-0000 (optional)", icon: <FaPhone /> },
      ],
    },
    {
      fields: [{ label: "Location", key: "location", type: "text", placeholder: "City, State/Country", required: true, icon: <FaMapMarkerAlt /> }],
    },
    {
      fields: [{ label: "Company Name", key: "companyName", type: "text", placeholder: "Enter company name", required: true, icon: <FaBuilding /> }],
    },
    {
      fields: [{ label: "Job Roles Offered", key: "jobRoles", type: "text", placeholder: "e.g., Software Engineer, Product Manager", required: true, icon: <FaBriefcase /> }],
    },
    {
      fields: [{ label: "Industry", key: "industry", type: "text", placeholder: "e.g., Technology, Finance, Healthcare", required: true, icon: <FaIndustry /> }],
    },
  ];

  return (
    <Offcanvas show={show} onHide={onHide} placement="end" style={{ width: '500px' }}>
      <Offcanvas.Header closeButton className="border-bottom bg-light">
        <Offcanvas.Title className="d-flex align-items-center gap-2">
          <IconContainer 
            icon={<FaUser className="text-white" />}
            bg={recruiter ? "warning" : "primary"}
            size={40}
          />
          <span className="fw-bold">{recruiter ? "Edit Recruiter" : "Add New Recruiter"}</span>
        </Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body className="bg-light">
        <Form>
          {formRows.map((row, i) => (
            <Row key={i} className={row.fields.length === 2 ? "g-3 mb-3" : "mb-3"}>
              {row.fields.map((field) => (
                <Col key={field.key}>
                  <FormField label={field.label} required={field.required}>
                    <IconInput
                      icon={field.icon}
                      type={field.type}
                      placeholder={field.placeholder}
                      value={form[field.key]}
                      onChange={(value) => handleChange(field.key, value)}
                      required={field.required}
                    />
                  </FormField>
                </Col>
              ))}
            </Row>
          ))}

          <div className="d-flex gap-2 mt-4 pt-3 border-top">
            <IconButton
              icon={<FaSave />}
              onClick={handleSave}
              className="flex-fill py-2 fw-semibold shadow-sm"
            >
              {recruiter ? "Update Recruiter" : "Save Recruiter"}
            </IconButton>
            <IconButton
              icon={<FaTimes />}
              variant="outline-secondary"
              onClick={onHide}
              className="px-4 py-2 fw-semibold"
            >
              Cancel
            </IconButton>
          </div>
        </Form>
      </Offcanvas.Body>
    </Offcanvas>
  );
};