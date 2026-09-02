export const formatSalary = (
  from: number,
  to: number,
  currency: string,
  period: string
) => {
  const periodMap = {
    month: 'в месяц',
    hour: 'в час',
    year: 'в год',
  };
  return `${from.toLocaleString()} - ${to.toLocaleString()} ${currency} ${
    periodMap[period as keyof typeof periodMap] || ''
  }`;
};

export const getLocationTypeLabel = (type: string) => {
  const labels = {
    remote: '🟢 Удаленно',
    office: '🏢 Офис',
    hybrid: '🏢 Гибрид',
  };
  return labels[type as keyof typeof labels] || type;
};

export const getEmploymentTypeLabel = (type: string) => {
  const labels = {
    full: 'Полная занятость',
    part: 'Частичная занятость',
    project: 'Проектная работа',
    internship: 'Стажировка',
  };
  return labels[type as keyof typeof labels] || type;
};