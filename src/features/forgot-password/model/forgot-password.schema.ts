import { z } from "zod";

export const formSchema = z.object({
  email: z
    .string()
    .nonempty({ message: "Введите email" })
    .email({ message: "Некорректный формат email" }),
});

export type ForgotPasswordFormValues = z.infer<typeof formSchema>;
