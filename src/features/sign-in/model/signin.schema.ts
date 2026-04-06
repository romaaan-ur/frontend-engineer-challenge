import { z } from "zod";

export const formSchema = z.object({
  email: z
    .string()
    .nonempty({ message: "Введите email" })
    .email({ message: "Некорректный формат email" }),
  password: z.string().nonempty({ message: "Введите пароль" }),
});

export type SignInFormValues = z.infer<typeof formSchema>;
