import { useState } from "react";
import { ForgotPassword } from "./ForgotPassword";
import { RecoveryPasswordSuccess } from "./ForgotPasswordSuccess";
import { useNavigate } from "react-router";

export default function RecoveryPasswordPage() {
  const navigate = useNavigate();

  const [sendEmail, setSendEmail] = useState(false);

  function onSendEmail() {
    setSendEmail(true);
  }

  function onBack() {
    navigate("/signin");
  }

  return !sendEmail ? (
    <ForgotPassword onSendEmail={onSendEmail} />
  ) : (
    <RecoveryPasswordSuccess onBack={onBack} />
  );
}
