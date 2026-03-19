import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().min(1, "Вкажіть ім'я").max(100),
  phone: z.string().min(1, "Вкажіть телефон або email").max(100),
  carInterest: z.string().optional(),
  budget: z.string().optional(),
  comment: z.string().optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
