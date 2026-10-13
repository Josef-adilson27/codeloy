// schemas/profile/experience.schema.ts
import { z } from 'zod';

export const experienceSchema = z.object({
  companyName: z.string().min(1, 'Название компании обязательно').max(100),
  companyUrl: z
    .url('Неверный URL')
    .optional()
    .or(z.literal('')),
  companyLogo: z.string().optional().or(z.literal('')),
  position: z.string().min(1, 'Должность обязательна').max(100),
  location: z.string().max(100).optional().or(z.literal('')),
  startDate: z.string().min(1, 'Дата начала обязательна'),
  endDate: z.string().optional().or(z.literal('')),
  isCurrent: z.boolean(),
  description: z.string().max(500).optional().or(z.literal('')),
  techStack: z.string().optional().or(z.literal('')),
}).refine(
  (data) => {
    // Если не текущая, endDate обязательна
    if (!data.isCurrent && !data.endDate) return false;
    // Если обе даты есть, endDate >= startDate
    if (data.endDate && data.startDate) {
      return new Date(data.endDate) >= new Date(data.startDate);
    }
    return true;
  },
  {
    message: 'Дата окончания должна быть позже даты начала',
    path: ['endDate'],
  },
);

export type ExperienceFormValues = z.infer<typeof experienceSchema>;