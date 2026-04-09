import { emailFieldValidation, passwordFieldValidation } from "@/entities/auth";
import { z } from "zod";

export const formSchema = z.object({
  email: emailFieldValidation,
  password: passwordFieldValidation,
});

export type SignInFormValues = z.infer<typeof formSchema>;
