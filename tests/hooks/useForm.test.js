import { act, renderHook } from "@testing-library/react";
import { useForm } from "../../src/hooks/useForm";

const initialForm = {
  email: "test@user.com",
  password: "contraseña123",
};

const formValidations = {
  email: [(value = "") => value.includes("@"), "El email debe llevar @"],
  password: [
    (value = "") => value.length > 5,
    "El password debe tener mas de 5 caracteres",
  ],
};

describe("Pruebas en useForm", () => {
  test("debe de regresar los valores por defecto", () => {
    const { result } = renderHook(() => useForm(initialForm));

    expect(result.current).toEqual({
      email: "test@user.com",
      password: "contraseña123",
      formState: initialForm,
      onInputChange: expect.any(Function),
      onResetForm: expect.any(Function),
      isFormValid: true,
    });
  });

  test("onInputChange solo debe cambiar el campo indicado en el target", () => {
    const { result } = renderHook(() => useForm(initialForm));

    const { onInputChange } = result.current;

    const target = {
      name: "email",
      value: "nuevo valor",
    };

    act(() => {
      onInputChange({ target });
    });

    expect(result.current.formState).toEqual({
      ...initialForm,
      email: "nuevo valor",
    });
  });

  test("onResetForm debe regresar el formulario a sus valores iniciales", () => {
    const { result } = renderHook(() => useForm(initialForm));

    const { onInputChange } = result.current;

    const target = {
      name: "email",
      value: "nuevo valor",
    };

    act(() => {
      onInputChange({ target });
    });

    expect(result.current.formState).toEqual({
      ...initialForm,
      email: "nuevo valor",
    });

    const { onResetForm } = result.current;

    act(() => {
      onResetForm();
    });

    expect(result.current.formState).toEqual(initialForm);
  });

  test("deben de pasar las validaciones de los campos", () => {
    const { result } = renderHook(() => useForm(initialForm, formValidations));

    const { emailValid, passwordValid, isFormValid } = result.current;

    expect(emailValid).toBeNull();
    expect(passwordValid).toBeNull();
    expect(isFormValid).toBe(true);
  });

  test("deben de fallar una de las validaciones de los campos y isFormValid debe ser false", () => {
    const { result } = renderHook(() => useForm(initialForm, formValidations));

    const { emailValid, passwordValid, isFormValid } = result.current;

    expect(emailValid).toBeNull();
    expect(passwordValid).toBeNull();
    expect(isFormValid).toBe(true);

    const { onInputChange } = result.current;

    const target = {
      name: "email",
      value: "emailnovalido.com",
    };

    act(() => {
      onInputChange({ target });
    });

    expect(result.current.emailValid).toBe("El email debe llevar @");
    expect(result.current.passwordValid).toBeNull();
    expect(result.current.isFormValid).toBe(false);
  });
});
