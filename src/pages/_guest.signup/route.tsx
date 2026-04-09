import {
  SignUpForm,
  type SignUpFormValues,
  formSchema,
} from "@/features/sign-up";
import { useSignUpMutation } from "@/shared/api/graphql/generated/react";
import { parseApiErrors } from "@/shared/api/graphql/handleError";
import { paths } from "@/shared/lib/paths";
import { Subtitle, TypographyH1 } from "@/shared/ui/typography";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";

export default function SignUpPage() {
  const navigate = useNavigate();
  const [mutate, { loading }] = useSignUpMutation();

  const form = useForm({
    resolver: zodResolver(formSchema),
  });

  function handleExistEmail() {
    form.setError("email", { message: "Данный адрес уже занят" });
  }

  function handleStrongPassword() {
    form.setError("password", { message: "" });
    form.setError("confirmPassword", {
      message:
        "Пароль должен содержать заглавные и строчные буквы, а также специальный символ",
    });
  }

  function parseErrors(errors: string[]) {
    console.log("errors", {errors}, errors.includes("invalid password"))
    if (errors.includes("email already registered")) {
      handleExistEmail();
    }
    if (errors.some(error => error.includes("invalid password"))) {
      handleStrongPassword();
    }
  }

  async function onSubmit(values: SignUpFormValues) {
    const result = await mutate({ variables: values });

    const errors = parseApiErrors(result.error);

    if (errors?.length) {
      return parseErrors(errors);
    }

    return navigate("/signin")
  }

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex items-center justify-center">
        <div className="max-w-100 w-full">
          <TypographyH1 className="mb-6">Регистрация в системе</TypographyH1>
          <SignUpForm form={form} loading={loading} onSubmit={onSubmit} />
          <div className="mt-8 text-xs text-tertiary text-normal leading-[1.7] text-center">
            Зарегистрировавшись пользователь принимает условия{" "}
            <Link to="/" className="underline underline-offset-3">
              договора оферты
            </Link>{" "}
            и{" "}
            <Link to="/" className="underline underline-offset-3">
              политики конфиденциальности
            </Link>
          </div>
        </div>
      </div>
      <div className="flex justify-center gap-1 py-8 border-t-1 border-stroke">
        <Subtitle className="text-secondary">Уже есть аккаунт?</Subtitle>
        <Link to={paths.signin} className="text-button text-accent">
          Войти
        </Link>
      </div>
    </div>
  );
}
