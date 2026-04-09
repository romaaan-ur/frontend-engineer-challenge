import { z } from "zod";

export const emailFieldValidation = z
  .string({ message: "Пожалуйста, заполните это поле" })
  .nonempty({ message: "Пожалуйста, заполните это поле" })
  .email({ message: "Недопустимый адрес почты" });
