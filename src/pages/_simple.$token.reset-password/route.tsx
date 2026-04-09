import { useState } from "react";
import { ResetPassword } from "./ResetPassword";
import { ResetPasswordStatus } from "./ResetPasswordStatus";
import { useNavigate } from "react-router";
import { paths } from "@/shared/lib/paths";

export default function ResetPasswordPage() {
  const navigate = useNavigate();

  const [resetPasswordStatus, setResetPassword] = useState<boolean>();

  async function onResetPassword() {
    setResetPassword(true);
  }

  function onBack() {
    navigate(paths.signin);
  }

  function onReply() {
    setResetPassword(undefined);
  }

  return !resetPasswordStatus ? (
    <ResetPassword onResetPassword={onResetPassword} />
  ) : (
    <ResetPasswordStatus
      resetStatus={resetPasswordStatus}
      onBack={onBack}
      onReply={onReply}
    />
  );
}
