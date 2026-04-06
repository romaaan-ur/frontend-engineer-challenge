import { useState } from "react";
import { ResetPassword } from "./ResetPassword";
import { ResetPasswordStatus } from "./ResetPasswordStatus";
import { useNavigate } from "react-router";

export default function ResetPasswordPage() {
  const navigate = useNavigate();

  const [resetPasswordStatus, setResetPassword] = useState<boolean>();

  function onResetPassword() {
    setResetPassword(true);
  }

  function onBack() {
    navigate("/signin");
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
