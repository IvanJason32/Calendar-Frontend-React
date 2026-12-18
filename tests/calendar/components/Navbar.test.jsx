import { fireEvent, render, screen } from "@testing-library/react";
import { Navbar } from "../../../src/calendar/components/Navbar";
import { useAuthStore } from "../../../src/hooks/useAuthStore";
import { authenticatedState } from "../../fixtures/authStates";

jest.mock("../../../src/hooks/useAuthStore");

describe("Pruebas en <Navbar />", () => {
  const mockStartLogout = jest.fn();

  beforeEach(() => jest.clearAllMocks());

  test("debe de renderizar el componente correctamente", () => {
    useAuthStore.mockReturnValue({
      user: authenticatedState.user,
      startLogout: mockStartLogout,
    });

    render(<Navbar />);

    expect(screen.getByText("Test User")).toBeTruthy();
    expect(screen.getByLabelText("btn-logout")).toBeTruthy();
  });

  test("debe llamar startLogout al presionar el boton", () => {
    useAuthStore.mockReturnValue({
      user: authenticatedState.user,
      startLogout: mockStartLogout,
    });

    render(<Navbar />);

    const btn = screen.getByLabelText("btn-logout");
    fireEvent.click(btn);

    expect(mockStartLogout).toHaveBeenCalledTimes(1);
  });
});
