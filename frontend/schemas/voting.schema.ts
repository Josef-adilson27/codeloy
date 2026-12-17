import { z } from "zod";

export const votingFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Название должно содержать минимум 3 символа")
    .max(100, "Название не должно превышать 100 символов"),
  description: z
    .string()
    .trim()
    .min(10, "Описание должно содержать минимум 10 символов")
    .max(500, "Описание не должно превышать 500 символов"),
});

export type VotingFormValues = z.infer<typeof votingFormSchema>;
