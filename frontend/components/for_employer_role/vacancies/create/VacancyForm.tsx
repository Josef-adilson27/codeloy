// components/vacancy/create/VacancyForm.tsx
'use client';

import { useRouter } from 'next/navigation';
import { VacancyStepBasic } from './VacancyStepBasic';
import { VacancyStepRequirements } from './VacancyStepRequirements';
import { VacancyStepConditions } from './VacancyStepConditions';
import { VacancyStepContacts } from './VacancyStepContacts';
import { VacancyFormActions } from './VacancyFormActions';
import { VacancyFormProvider, useVacancyForm } from './VacancyFormContext';

const FormContent = () => {
  const { step } = useVacancyForm();

  const renderStep = () => {
    switch (step) {
      case 1:
        return <VacancyStepBasic />;
      case 2:
        return <VacancyStepRequirements />;
      case 3:
        return <VacancyStepConditions />;
      case 4:
        return <VacancyStepContacts />;
      default:
        return null;
    }
  };

  return (
    <form>
      {renderStep()}
      <VacancyFormActions />
    </form>
  );
};

export const VacancyForm = () => {
  return (
    <VacancyFormProvider>
      <FormContent />
    </VacancyFormProvider>
  );
};