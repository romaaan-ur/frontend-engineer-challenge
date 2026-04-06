import { z } from "zod";

export const formSchema = z.object({
  password: z.string().nonempty({ message: "Введите email" }),
  confirmPassword: z.string().nonempty(),
});

export type ResetPasswordFormValues = z.infer<typeof formSchema>;
