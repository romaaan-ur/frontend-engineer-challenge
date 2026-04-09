import { z } from "zod";

export const MIN_PASSWORD_LENGTH = 8;

export const PASSWORD_MISMATCH_MESSAGE = "Пароли не совпадают";

export const passwordFieldValidation = z
  .string({ message: "Пожалуйста, заполните это поле" })
  .nonempty({ message: "Пожалуйста, заполните это поле" })
  .min(MIN_PASSWORD_LENGTH, `Минимум ${MIN_PASSWORD_LENGTH} символов`);
