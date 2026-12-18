import { fireEvent, render, screen, within } from "@testing-library/react";
import Swal from "sweetalert2";
import { LoginPage } from "../../../src/auth/pages/LoginPage";
import { useAuthStore } from "../../../src/hooks/useAuthStore";

jest.mock("../../../src/hooks/useAuthStore");

describe("Pruebas en <LoginPage />", () => {
  const mockStartLogin = jest.fn();
  const mockStartRegister = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    useAuthStore.mockReturnValue({
      errorMessage: null,
      startLogin: mockStartLogin,
      startRegister: mockStartRegister,
    });
  });

  afterEach(() => jest.restoreAllMocks());

  test("debe renderizar el componente correctamente", () => {
    render(<LoginPage />);

    expect(screen.getByText("Ingreso")).toBeTruthy();
    expect(screen.getByText("Registro")).toBeTruthy();
  });

  test("debe de realizar el envio del login correctamente", () => {
    render(<LoginPage />);

    const loginForm = screen.getByRole("form", { name: "login-form" });

    const emailInput = within(loginForm).getByPlaceholderText("Correo");
    const passwordInput = within(loginForm).getByPlaceholderText("Contraseña");

    fireEvent.change(emailInput, { target: { value: "test@correo.com" } });
    fireEvent.change(passwordInput, { target: { value: "123456" } });

    const btnSubmitLogin = within(loginForm).getByRole("button", {
      name: "Login",
    });

    fireEvent.click(btnSubmitLogin);

    expect(mockStartLogin).toHaveBeenCalledWith("test@correo.com", "123456");
    expect(mockStartLogin).toHaveBeenCalledTimes(1);
  });

  test("debe de mostrarse Swal error si hay errorMessage", () => {
    const swalSpy = jest.spyOn(Swal, "fire").mockImplementation(() => {});

    useAuthStore.mockReturnValue({
      errorMessage: "test-error",
      startLogin: mockStartLogin,
      startRegister: mockStartRegister,
    });

    render(<LoginPage />);

    expect(swalSpy).toHaveBeenCalledWith(
      "Ocurrio un error",
      "test-error",
      "error",
    );
  });

  test("no debe de mostrarse Swal error si no hay errorMessage", () => {
    const swalSpy = jest.spyOn(Swal, "fire").mockImplementation(() => {});

    render(<LoginPage />);

    expect(swalSpy).not.toHaveBeenCalled();
  });

  test("debe enviar el registro correctamente", () => {
    const swalSpy = jest.spyOn(Swal, "fire").mockImplementation(() => {});

    render(<LoginPage />);

    const registerForm = screen.getByRole("form", { name: "register-form" });

    const nameInput = within(registerForm).getByPlaceholderText("Nombre");
    const emailInput = within(registerForm).getByPlaceholderText("Correo");
    const passwordInput =
      within(registerForm).getByPlaceholderText("Contraseña");
    const password2Input = within(registerForm).getByPlaceholderText(
      "Repita la contraseña",
    );

    fireEvent.change(nameInput, { target: { value: "Test Name" } });
    fireEvent.change(emailInput, { target: { value: "test@correo.com" } });
    fireEvent.change(passwordInput, { target: { value: "123456" } });
    fireEvent.change(password2Input, { target: { value: "123456" } });

    const btnSubmitRegister = within(registerForm).getByRole("button", {
      name: "Crear cuenta",
    });

    fireEvent.click(btnSubmitRegister);

    expect(swalSpy).not.toHaveBeenCalled();
    expect(mockStartRegister).toHaveBeenCalledWith(
      "Test Name",
      "test@correo.com",
      "123456",
    );
    expect(mockStartRegister).toHaveBeenCalledTimes(1);
  });

  test("debe mostrarse el Swal error si las contraseñas no son iguales", () => {
    const swalSpy = jest.spyOn(Swal, "fire").mockImplementation(() => {});

    render(<LoginPage />);

    const registerForm = screen.getByRole("form", { name: "register-form" });

    const nameInput = within(registerForm).getByPlaceholderText("Nombre");
    const emailInput = within(registerForm).getByPlaceholderText("Correo");
    const passwordInput =
      within(registerForm).getByPlaceholderText("Contraseña");
    const password2Input = within(registerForm).getByPlaceholderText(
      "Repita la contraseña",
    );

    fireEvent.change(nameInput, { target: { value: "Test Name" } });
    fireEvent.change(emailInput, { target: { value: "test@correo.com" } });
    fireEvent.change(passwordInput, { target: { value: "123456" } });
    fireEvent.change(password2Input, {
      target: { value: "contraseña-diferente" },
    });

    const btnSubmitRegister = within(registerForm).getByRole("button", {
      name: "Crear cuenta",
    });

    fireEvent.click(btnSubmitRegister);

    expect(swalSpy).toHaveBeenCalledWith(
      "Error al crear usuario",
      "Las contraseñas no son iguales",
      "error",
    );
    expect(mockStartRegister).not.toHaveBeenCalled();
  });
});
