import { paths } from "@/shared/lib/paths";
import { Button } from "@/shared/ui/button";
import { FieldDescription } from "@/shared/ui/field";
import { TypographyH1 } from "@/shared/ui/typography";
import { Link } from "react-router";

interface Props {
  resetToken: string;
  onBack: () => void;
}

export function RecoveryPasswordStatus(props: Props) {
  return (
    <div className="flex flex-col max-w-120 w-full">
      <div className="flex flex-col gap-6">
        <div className="flex gap-2 items-center">
          <TypographyH1>Проверьте свою почту</TypographyH1>
        </div>
        <FieldDescription>
          Мы отправили на почту письмо с ссылкой для восстановления пароля
        </FieldDescription>
      </div>
      <Button className="mt-8" variant="secondary-main" onClick={props.onBack}>
        Назад в авторизацию
      </Button>
      <Link to={paths["reset-password"](props.resetToken)}>
        <Button
          className="mt-8 w-full"
          variant="secondary-main"
          onClick={props.onBack}
        >
          Сбросить пароль
        </Button>
      </Link>
    </div>
  );
}
