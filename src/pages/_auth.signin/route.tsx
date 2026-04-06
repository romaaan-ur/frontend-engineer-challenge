import { Link } from "react-router";

import { SignInForm } from "@/features/sign-in";

import { Subtitle, TypographyH1 } from "@/shared/ui/typography";
import { Button } from "@/shared/ui/button";

export default function SignInPage() {
  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 flex items-center justify-center">
        <div className="max-w-100 w-full">
          <TypographyH1 className="mb-6">Войти в систему</TypographyH1>
          <SignInForm />
          <Link to="/forgot-password">
            <Button className="w-full mt-3" variant="link">
              Забыли пароль?
            </Button>
          </Link>
        </div>
      </div>
      <div className="flex justify-center gap-1 py-8 border-t-1 border-stroke">
        <Subtitle className="text-secondary">Еще не зарегистрированы?</Subtitle>
        <Link to="/signup" className="text-button text-accent">
          Регистрация
        </Link>
      </div>
    </div>
  );
}
