import { SignUpForm } from "@/features/sign-up";
import { Subtitle, TypographyH1 } from "@/shared/ui/typography";
import { Link } from "react-router";

export default function SignUpPage() {
  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex items-center justify-center">
        <div className="max-w-100 w-full">
          <TypographyH1 className="mb-6">Регистрация в системе</TypographyH1>
          <SignUpForm />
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
        <Link to="/signin" className="text-button text-accent">
          Войти
        </Link>
      </div>
    </div>
  );
}
