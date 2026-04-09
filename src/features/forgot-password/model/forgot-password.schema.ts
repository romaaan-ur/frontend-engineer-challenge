import { emailFieldValidation } from "@/entities/auth";
import { z } from "zod";

export const formSchema = z.object({
  email: emailFieldValidation
});

export type ForgotPasswordFormValues = z.infer<typeof formSchema>;
