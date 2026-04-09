import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ForgotPasswordForm } from "./ForgotPasswordForm";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { formSchema } from "../model/forgot-password.schema";

interface Props {
  onSubmit: () => void;
}

const values = {
  email: "test@gmail.com",
};

function TestForm(props: Props) {
  const form = useForm({ resolver: zodResolver(formSchema) });

  return (
    <ForgotPasswordForm form={form} loading={false} onSubmit={props.onSubmit} />
  );
}

describe("ForgotPasswordForm", () => {
  it("renders email field and submit button", () => {
    const onSubmit = vi.fn();

    render(<TestForm onSubmit={onSubmit} />);

    const emailInput = screen.getByRole("textbox", { name: /e-mail/i });
    const submit = screen.getByRole("button", { name: "Восстановить пароль" });

    expect(emailInput).toBeInTheDocument();
    expect(submit).toBeInTheDocument();
  });

  it("submits form with entered values", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render(<TestForm onSubmit={onSubmit} />);

    const emailInput = screen.getByRole("textbox", { name: /e-mail/i });
    const submit = screen.getByRole("button", { name: "Восстановить пароль" });

    await user.type(emailInput, values.email);

    await user.click(submit);

    expect(onSubmit).toHaveBeenCalled();
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledWith(
      values,
      expect.anything(),
    );
  });

  it("shows validation errors and does not submit empty form", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render(<TestForm onSubmit={onSubmit} />);

    const emailInput = screen.getByRole("textbox", { name: /e-mail/i });
    const submit = screen.getByRole("button", { name: "Восстановить пароль" });

    await user.click(submit);

    expect(onSubmit).not.toHaveBeenCalled();
    expect(emailInput).toHaveAttribute("aria-invalid", "true");
  });

  it("marks only invalid field and does not submit form", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render(<TestForm onSubmit={onSubmit} />);

    const emailInput = screen.getByRole("textbox", { name: /e-mail/i });
    const submit = screen.getByRole("button", { name: "Восстановить пароль" });

    await user.click(submit);

    await user.type(emailInput, "test");
    expect(emailInput).toHaveAttribute("aria-invalid", "true");
    await user.clear(emailInput);
    await user.type(emailInput, "test@g");
    expect(emailInput).toHaveAttribute("aria-invalid", "true");
    await user.clear(emailInput);
    await user.type(emailInput, "@mail.com");
    expect(emailInput).toHaveAttribute("aria-invalid", "true");
    await user.clear(emailInput);
    await user.type(emailInput, "test@mail");
    expect(emailInput).toHaveAttribute("aria-invalid", "true");
    await user.clear(emailInput);
    await user.type(emailInput, "test@mail.");
    expect(emailInput).toHaveAttribute("aria-invalid", "true");
    await user.clear(emailInput);
    await user.type(emailInput, "test@mail,com");
    expect(emailInput).toHaveAttribute("aria-invalid", "true");
    await user.clear(emailInput);
    await user.type(emailInput, values.email);
    expect(emailInput).toHaveAttribute("aria-invalid", "false");

    await user.click(submit);

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledWith(
      values,
      expect.anything(),
    );
  });
});
