import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SignUpForm } from "./SignUpForm";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { formSchema } from "../model/signup.schema";

interface Props {
  onSubmit: () => void;
}

const values = {
  email: "test@gmail.com",
  password: "password",
  confirmPassword: "password",
};

function TestForm(props: Props) {
  const form = useForm({ resolver: zodResolver(formSchema) });

  return <SignUpForm form={form} loading={false} onSubmit={props.onSubmit} />;
}

describe("SignUpForm", () => {
  it("renders email field, password field, confirm password field and submit button", () => {
    const onSubmit = vi.fn();

    render(<TestForm onSubmit={onSubmit} />);

    const emailInput = screen.getByRole("textbox", { name: /e-mail/i });
    const passwordInput = screen.getByLabelText("Пароль");
    const confirmPasswordInput = screen.getByLabelText("Повторите пароль");
    const submit = screen.getByRole("button", { name: "Зарегистрироваться" });

    expect(emailInput).toBeInTheDocument();
    expect(passwordInput).toBeInTheDocument();
    expect(confirmPasswordInput).toBeInTheDocument();
    expect(submit).toBeInTheDocument();
  });

  it("submits form with entered values", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render(<TestForm onSubmit={onSubmit} />);

    const emailInput = screen.getByRole("textbox", { name: /e-mail/i });
    const passwordInput = screen.getByLabelText("Пароль");
    const confirmPasswordInput = screen.getByLabelText("Повторите пароль");
    const submit = screen.getByRole("button", { name: "Зарегистрироваться" });

    await user.type(emailInput, values.email);

    await user.type(passwordInput, values.password);
    await user.type(confirmPasswordInput, values.confirmPassword);
    await user.click(submit);

    expect(onSubmit).toHaveBeenCalled();
  });

  it("shows validation errors and does not submit empty form", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render(<TestForm onSubmit={onSubmit} />);

    const emailInput = screen.getByRole("textbox", { name: /e-mail/i });
    const passwordInput = screen.getByLabelText("Пароль");
    const confirmPasswordInput = screen.getByLabelText("Повторите пароль");
    const submit = screen.getByRole("button", { name: "Зарегистрироваться" });

    await user.click(submit);

    expect(onSubmit).not.toHaveBeenCalled();
    expect(emailInput).toHaveAttribute("aria-invalid", "true");
    expect(passwordInput).toHaveAttribute("aria-invalid", "true");
    expect(confirmPasswordInput).toHaveAttribute("aria-invalid", "true");
  });

  it("marks only invalid field and does not submit form", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render(<TestForm onSubmit={onSubmit} />);

    const emailInput = screen.getByRole("textbox", { name: /e-mail/i });
    const passwordInput = screen.getByLabelText("Пароль");
    const confirmPasswordInput = screen.getByLabelText("Повторите пароль");
    const submit = screen.getByRole("button", { name: "Зарегистрироваться" });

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

    await user.type(passwordInput, "q");
    expect(passwordInput).toHaveAttribute("aria-invalid", "true");
    await user.clear(passwordInput);
    await user.type(passwordInput, "qw");
    expect(passwordInput).toHaveAttribute("aria-invalid", "true");
    await user.clear(passwordInput);
    await user.type(passwordInput, "qw");
    expect(passwordInput).toHaveAttribute("aria-invalid", "true");
    await user.clear(passwordInput);
    await user.type(passwordInput, "qwe");
    expect(passwordInput).toHaveAttribute("aria-invalid", "true");
    await user.clear(passwordInput);
    await user.type(passwordInput, "qwer");
    expect(passwordInput).toHaveAttribute("aria-invalid", "true");
    await user.clear(passwordInput);
    await user.type(passwordInput, "qwert");
    expect(passwordInput).toHaveAttribute("aria-invalid", "true");
    await user.clear(passwordInput);
    await user.type(passwordInput, "qwerty");
    expect(passwordInput).toHaveAttribute("aria-invalid", "true");
    await user.clear(passwordInput);
    await user.type(passwordInput, "qwerty1");
    expect(passwordInput).toHaveAttribute("aria-invalid", "true");
    await user.clear(passwordInput);
    await user.type(passwordInput, values.password);
    expect(passwordInput).toHaveAttribute("aria-invalid", "false");

    await user.type(confirmPasswordInput, "q");
    expect(confirmPasswordInput).toHaveAttribute("aria-invalid", "true");
    await user.clear(confirmPasswordInput);
    await user.type(confirmPasswordInput, "qw");
    expect(confirmPasswordInput).toHaveAttribute("aria-invalid", "true");
    await user.clear(confirmPasswordInput);
    await user.type(confirmPasswordInput, "qw");
    expect(confirmPasswordInput).toHaveAttribute("aria-invalid", "true");
    await user.clear(confirmPasswordInput);
    await user.type(confirmPasswordInput, "qwe");
    expect(confirmPasswordInput).toHaveAttribute("aria-invalid", "true");
    await user.clear(confirmPasswordInput);
    await user.type(confirmPasswordInput, "qwer");
    expect(confirmPasswordInput).toHaveAttribute("aria-invalid", "true");
    await user.clear(confirmPasswordInput);
    await user.type(confirmPasswordInput, "qwert");
    expect(confirmPasswordInput).toHaveAttribute("aria-invalid", "true");
    await user.clear(confirmPasswordInput);
    await user.type(confirmPasswordInput, "qwerty");
    expect(confirmPasswordInput).toHaveAttribute("aria-invalid", "true");
    await user.clear(confirmPasswordInput);
    await user.type(confirmPasswordInput, "qwerty1");
    expect(confirmPasswordInput).toHaveAttribute("aria-invalid", "true");
    await user.clear(confirmPasswordInput);
    await user.type(confirmPasswordInput, "qwerty12");
    expect(confirmPasswordInput).toHaveAttribute("aria-invalid", "true");
    await user.clear(confirmPasswordInput);
    await user.type(confirmPasswordInput, values.confirmPassword);

    await user.click(submit);

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledWith(
      {
        email: values.email,
        password: values.password,
        confirmPassword: values.confirmPassword,
      },
      expect.anything(),
    );
  });
});
