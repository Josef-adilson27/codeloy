import { z } from 'zod';

export const experienceSchema = z
  .object({
    id:z.string().optional().or(z.literal("")),
    companyName: z.string().min(1, "Название компании обязательно").max(100),
    companyUrl: z.url("Неверный URL").optional().or(z.literal("")),
    companyLogo: z.string().optional().or(z.literal("")),
    position: z.string().min(1, "Должность обязательна").max(100),
    location: z.string().max(100).optional().or(z.literal("")),
    startDate: z.string().min(1, "Дата начала обязательна"),
    endDate: z.string().optional().or(z.literal("")),
    isCurrent: z.boolean(),
    description: z
      .string()
      .max(2000, "Не более 2000 символов")
      .optional()
      .or(z.literal("")),
    techStack: z.string().optional().or(z.literal("")),
  })
  .superRefine((data, ctx) => {
    if (data.isCurrent) return; 

    if (!data.endDate) {
      ctx.addIssue({
        code: "custom",
        message: "Укажите дату окончания или отметьте работу как текущую",
        path: ["endDate"],
      });
      return;
    }

    if (data.startDate && new Date(data.endDate) < new Date(data.startDate)) {
      ctx.addIssue({
        code: "custom",
        message: "Дата окончания не может быть раньше даты начала",
        path: ["endDate"],
      });
    }
  });

export type ExperienceFormValues = z.infer<typeof experienceSchema>;