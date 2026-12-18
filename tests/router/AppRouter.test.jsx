import { render, screen } from "@testing-library/react";
import { useAuthStore } from "../../src/hooks/useAuthStore";
import { MemoryRouter } from "react-router-dom";
import { AppRouter } from "../../src/router/AppRouter";

jest.mock("../../src/hooks/useAuthStore");

jest.mock("../../src/auth/pages/LoginPage", () => ({
  LoginPage: () => <h1>LoginPage</h1>,
}));

jest.mock("../../src/calendar/pages/CalendarPage", () => ({
  CalendarPage: () => <h1>CalendarPage</h1>,
}));

describe("Pruebas para <AppRouter />", () => {
  const mockCheckAuthToken = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    useAuthStore.mockReturnValue({
      status: "checking",
      checkAuthToken: mockCheckAuthToken,
    });
  });

  test("debe de llamarse checkAuthToken al renderizar el componente", () => {
    render(
      <MemoryRouter
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <AppRouter />
      </MemoryRouter>,
    );

    expect(mockCheckAuthToken).toHaveBeenCalledTimes(1);
  });

  test("debe de mostrarse la pantalla de carga cuando status es checking", () => {
    render(
      <MemoryRouter
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <AppRouter />
      </MemoryRouter>,
    );

    expect(screen.getByText("Cargando...")).toBeTruthy();
    expect(screen.queryByText("LoginPage")).toBeNull();
    expect(screen.queryByText("CalendarPage")).toBeNull();
  });

  test("debe redirigir al login si no está autenticado e intenta entrar a /calendar", () => {
    useAuthStore.mockReturnValue({
      status: "not-authenticated",
      checkAuthToken: mockCheckAuthToken,
    });

    render(
      <MemoryRouter
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
        initialEntries={["/calendar"]}
      >
        <AppRouter />
      </MemoryRouter>,
    );

    expect(screen.queryByText("Cargando...")).toBeNull();
    expect(screen.queryByText("CalendarPage")).toBeNull();
    expect(screen.getByText("LoginPage")).toBeTruthy();
  });

  test("debe redirigir al calendar si esta autenticado e intenta entrar a /auth/login", () => {
    useAuthStore.mockReturnValue({
      status: "authenticated",
      checkAuthToken: mockCheckAuthToken,
    });

    render(
      <MemoryRouter
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
        initialEntries={["/auth/login"]}
      >
        <AppRouter />
      </MemoryRouter>,
    );

    expect(screen.queryByText("Cargando...")).toBeNull();
    expect(screen.queryByText("LoginPage")).toBeNull();
    expect(screen.getByText("CalendarPage")).toBeTruthy();
  });
});
