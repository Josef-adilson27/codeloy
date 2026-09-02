import { z } from "zod";

export const educationSchema = z
  .object({
    institution: z
      .string()
      .min(2, "Специализация должна содержать минимум 2 символа")
      .max(100, "Название вуза не должно превышать 100 символов")
      .or(z.literal("")),

    specialization: z
      .string()
      .min(2, "Специализация должна содержать минимум 2 символа")
      .max(150, "Специализация не должна превышать 150 символов")
      .or(z.literal("")),

    degree: z
      .string()
      .min(2, "Степень должна содержать минимум 2 символа")
      .max(50, "Степень не должна превышать 50 символов")
      .or(z.literal("")),

    fieldOfStudy: z
      .string()
      .max(100, "Направление не должно превышать 100 символов")
      .or(z.literal("")),

    startDate: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Неверный формат даты (ГГГГ-ММ-ДД)")
      .or(z.literal("")),

    endDate: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Неверный формат даты (ГГГГ-ММ-ДД)")
      .or(z.literal("")),

    grade: z
      .string()
      .regex(/^\d+(\.\d{1,2})?$/, "Введите число (например: 4.5)")
      .max(5, "Средний балл не должен превышать 5")
      .or(z.literal("")),

    description: z
      .string()
      .max(500, "Описание не должно превышать 500 символов"),


    graduated: z.boolean().default(false).or(z.literal(false)),
    isCurrent: z.boolean().default(false).or(z.literal(false)),
  })
  .refine(
    (data) => {
      if (data.graduated && !data.isCurrent && !data.endDate) {
        return false;
      }
      return true;
    },
    {
      message: "Укажите дату окончания обучения",
      path: ["endDate"],
    },
  )
  .refine(
    (data) => {
      if (data.startDate && data.endDate && data.startDate > data.endDate) {
        return false;
      }
      return true;
    },
    {
      message: "Дата окончания не может быть раньше даты начала",
      path: ["endDate"],
    },
  );

export type EducationFormValues = z.infer<typeof educationSchema>;
