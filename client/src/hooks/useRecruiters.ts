// src/hooks/useRecruiters.ts
import { useState } from "react";
import {type Recruiter } from "../types/recruiter";

export const useRecruiters = () => {
  const [recruiters, setRecruiters] = useState<Recruiter[]>([]);

  const addRecruiter = (recruiter: Recruiter) => {
    setRecruiters(prev => [...prev, { ...recruiter, id: Date.now() }]);
  };

  const updateRecruiter = (recruiter: Recruiter) => {
    setRecruiters(prev =>
      prev.map(r => r.id === recruiter.id ? recruiter : r)
    );
  };

  const deleteRecruiter = (id: number) => {
    setRecruiters(prev => prev.filter(r => r.id !== id));
  };

  return {
    recruiters,
    addRecruiter,
    updateRecruiter,
    deleteRecruiter
  };
};