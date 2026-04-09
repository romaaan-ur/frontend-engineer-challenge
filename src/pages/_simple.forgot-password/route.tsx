import { useState } from "react";
import { ForgotPassword } from "./ForgotPassword";
import { RecoveryPasswordStatus } from "./ForgotPasswordStatus";
import { useNavigate } from "react-router";

export default function RecoveryPasswordPage() {
  const navigate = useNavigate();

  const [resetPasswordToken, setResetPasswordToken] = useState<string>();

  function onSendEmail(token: string) {
    setResetPasswordToken(token);
  }

  function onBack() {
    navigate("/signin");
  }

  return !resetPasswordToken ? (
    <ForgotPassword onSendEmail={onSendEmail} />
  ) : (
    <RecoveryPasswordStatus resetToken={resetPasswordToken} onBack={onBack} />
  );
}
