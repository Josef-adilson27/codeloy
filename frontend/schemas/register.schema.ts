import z from "zod";

export const registerSchema = z
  .object({
    email: z.email("Неверный Email"),
    name: z
      .string()
      .min(2, "Имя должно содержать минимум 2 символа")
      .max(50, "Имя не должно превышать 50 символов")
      .optional(), // ✅ Добавьте .optional()
    password: z
      .string()
      .min(6, "Пароль должен быть минимум 6 символов")
      .max(50, "Пароль не должен превышать 50 символов")
      .regex(
        /^(?=.*[A-Za-z])(?=.*\d)/,
        "Пароль должен содержать хотя бы одну букву и одну цифру",
      ),

    deviceName: z.string().optional(),

    confirmPassword: z
      .string()
      .min(6, "Подтверждение пароля должно содержать минимум 6 символов")
      .max(50, "Подтверждение пароля не должно превышать 50 символов")
      .optional(),

    consentToProcessing: z.boolean().refine((val) => val === true, {
      message: "Необходимо согласие на обработку персональных данных",
    }),
  })

  .refine((data) => data.password === data.confirmPassword, {
    message: "Пароли не совпадают",
    path: ["confirmPassword"],
  });

export type RegisterFormData = z.infer<typeof registerSchema>;
