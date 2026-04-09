import { emailFieldValidation, passwordFieldValidation } from "@/entities/auth";
import { PASSWORD_MISMATCH_MESSAGE } from "@/entities/auth/model/passwordField.validation";
import { z } from "zod";

export const formSchema = z
  .object({
    email: emailFieldValidation,
    password: passwordFieldValidation,
    confirmPassword: passwordFieldValidation,
  })
  .superRefine(({ password, confirmPassword }, ctx) => {
    if (confirmPassword !== password) {
      ctx.addIssue({
        code: "custom",
        path: ["confirmPassword"],
        message: PASSWORD_MISMATCH_MESSAGE,
      });
    }
  });

export type SignUpFormValues = z.infer<typeof formSchema>;
