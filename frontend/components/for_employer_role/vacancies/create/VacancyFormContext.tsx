// components/vacancy/create/VacancyFormContext.tsx
'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

export type VacancyFormData = {
  title: string;
  company: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  techStack: string[];
  level: 'Junior' | 'Middle' | 'Senior' | 'Lead' | 'Architect';
  salaryFrom: number;
  salaryTo: number;
  currency: string;
  location: string;
  locationType: 'remote' | 'office' | 'hybrid';
  employmentType: 'full' | 'part' | 'project' | 'internship';
  experience: number;
  benefits: string[];
  contactName: string;
  contactPosition: string;
  contactEmail: string;
  contactPhone: string;
};

const defaultFormData: VacancyFormData = {
  title: '',
  company: '',
  description: '',
  responsibilities: [],
  requirements: [],
  techStack: [],
  level: 'Middle',
  salaryFrom: 0,
  salaryTo: 0,
  currency: '₽',
  location: '',
  locationType: 'hybrid',
  employmentType: 'full',
  experience: 3,
  benefits: [],
  contactName: '',
  contactPosition: '',
  contactEmail: '',
  contactPhone: '',
};

type VacancyFormContextType = {
  formData: VacancyFormData;
  setFormData: (data: VacancyFormData | ((prev: VacancyFormData) => VacancyFormData)) => void;
  step: number;
  setStep: (step: number) => void;
  isSubmitting: boolean;
  setIsSubmitting: (loading: boolean) => void;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  handleNumberChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  addItem: (listKey: keyof VacancyFormData, value: string) => void;
  removeItem: (listKey: keyof VacancyFormData, index: number) => void;
};

const VacancyFormContext = createContext<VacancyFormContextType | null>(null);

export const VacancyFormProvider = ({ children }: { children: ReactNode }) => {
  const [formData, setFormData] = useState<VacancyFormData>(defaultFormData);
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: Number(value) }));
  };

  const addItem = (listKey: keyof VacancyFormData, value: string) => {
    if (!value.trim()) return;
    setFormData((prev) => ({
      ...prev,
      [listKey]: [...(prev[listKey] as string[]), value.trim()],
    }));
  };

  const removeItem = (listKey: keyof VacancyFormData, index: number) => {
    setFormData((prev) => ({
      ...prev,
      [listKey]: (prev[listKey] as string[]).filter((_, i) => i !== index),
    }));
  };

  return (
    <VacancyFormContext.Provider
      value={{
        formData,
        setFormData,
        step,
        setStep,
        isSubmitting,
        setIsSubmitting,
        handleChange,
        handleNumberChange,
        addItem,
        removeItem,
      }}
    >
      {children}
    </VacancyFormContext.Provider>
  );
};

export const useVacancyForm = () => {
  const context = useContext(VacancyFormContext);
  if (!context) {
    throw new Error('useVacancyForm must be used within VacancyFormProvider');
  }
  return context;
};