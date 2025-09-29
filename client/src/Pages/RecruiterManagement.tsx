// src/pages/RecruiterManagement/RecruiterManagement.tsx
import { useState } from "react";
import { type Recruiter } from "../types/recruiter";
import { PageHeader } from "../ui/organisms/PageHeader/PageHeader";
import { RecruiterForm } from "../ui/organisms/RecruiterForm/RecruiterForm";
import { RecruiterTable } from "../ui/organisms/RecruiterTable/RecruiterTable";
import { IconButton } from "../ui/atoms/Button/IconButton";
import { MainLayout } from "../ui/layouts/MainLayout/MainLayout";
import { FaUserPlus } from "react-icons/fa";
import { useRecruiters } from "../hooks/useRecruiters";

export const RecruiterManagement = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingRecruiter, setEditingRecruiter] = useState<Recruiter | null>(null);
  
  const { recruiters, addRecruiter, updateRecruiter, deleteRecruiter } = useRecruiters();

  const handleSave = (recruiter: Recruiter) => {
    if (editingRecruiter) {
      updateRecruiter(recruiter);
    } else {
      addRecruiter(recruiter);
    }
    setEditingRecruiter(null);
    setShowForm(false);
  };

  const handleEdit = (recruiter: Recruiter) => {
    setEditingRecruiter(recruiter);
    setShowForm(true);
  };

  const handleDelete = (id: number) => {
    deleteRecruiter(id);
  };

  const addButton = (
    <IconButton
      icon={<FaUserPlus />}
      onClick={() => setShowForm(true)}
      className="px-4 py-2 fw-semibold shadow-sm"
    >
      Add Recruiter
    </IconButton>
  );

  return (
    <MainLayout>
      <PageHeader
        title="Recruiter Management"
        description="Manage your recruitment contacts and relationships"
        count={recruiters.length}
        actionButton={addButton}
      />

      <div className="container-fluid p-4">
        <RecruiterForm
          show={showForm}
          onHide={() => {
            setShowForm(false);
            setEditingRecruiter(null);
          }}
          recruiter={editingRecruiter}
          onSave={handleSave}
        />

        <RecruiterTable
          recruiters={recruiters}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </MainLayout>
  );
};