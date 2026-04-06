import { Button } from "@/shared/ui/button";
import { FieldDescription } from "@/shared/ui/field";
import { TypographyH1 } from "@/shared/ui/typography";

interface Props {
  resetStatus: boolean;
  onBack: () => void;
  onReply: () => void;
}

export function ResetPasswordStatus(props: Props) {
  return (
    <div className="flex flex-col w-full max-w-120 gap-8">
      <div className="flex flex-col gap-6">
        <div className="flex">
          <TypographyH1>
            {props.resetStatus
              ? "Пароль был восстановлен"
              : "Пароль не был восстановлен"}
          </TypographyH1>
        </div>
        <FieldDescription>
          {props.resetStatus
            ? "Перейдите на страницу авторизации, чтобы войти в систему с новым паролем"
            : "По каким-то причинам мы не смогли изменить ваш пароль. Попробуйте ещё раз через некоторое время."}
        </FieldDescription>
      </div>
      <div className="flex flex-col">
        <Button variant="secondary-main" onClick={props.onBack}>
          Назад в авторизацию
        </Button>
        {!props.resetStatus && (
          <Button variant="link" onClick={props.onReply}>
            Попробовать заново
          </Button>
        )}
      </div>
    </div>
  );
}
