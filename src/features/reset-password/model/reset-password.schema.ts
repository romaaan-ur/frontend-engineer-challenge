import { passwordFieldValidation } from "@/entities/auth";
import { z } from "zod";

export const formSchema = z.object({
  password: passwordFieldValidation,
  confirmPassword: passwordFieldValidation,
});

export type ResetPasswordFormValues = z.infer<typeof formSchema>;
