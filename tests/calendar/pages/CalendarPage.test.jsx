import { fireEvent, render, screen } from "@testing-library/react";
import { CalendarPage } from "../../../src/calendar";
import { useUiStore } from "../../../src/hooks/useUiStore";
import { useAuthStore } from "../../../src/hooks/useAuthStore";
import { useCalendarStore } from "../../../src/hooks/useCalendarStore";
import { authenticatedState } from "../../fixtures/authStates";
import { events } from "../../fixtures/calendarStates";

jest.mock("../../../src/hooks/useUiStore");
jest.mock("../../../src/hooks/useAuthStore");
jest.mock("../../../src/hooks/useCalendarStore");

describe("Pruebas en <CalendarPage />", () => {
  const mockStartLoadingEvents = jest.fn();
  const mockSetActiveEvent = jest.fn();
  const mockOnOpenModal = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
    useUiStore.mockReturnValue({
      onOpenModal: mockOnOpenModal,
      isOpenDateModal: false,
    });
    useAuthStore.mockReturnValue({
      user: authenticatedState.user,
    });
    useCalendarStore.mockReturnValue({
      events: [],
      activeEvent: null,
      setActiveEvent: mockSetActiveEvent,
      startLoadingEvents: mockStartLoadingEvents,
    });
  });

  test("debe de llamarse startLoadingEvents al renderizar el componente", () => {
    render(<CalendarPage />);

    expect(mockStartLoadingEvents).toHaveBeenCalledTimes(1);
  });

  test("debe de mostrarse FabDelete si hay un evento activo", () => {
    useCalendarStore.mockReturnValue({
      events: [],
      activeEvent: { ...events[1] },
      setActiveEvent: mockSetActiveEvent,
      startLoadingEvents: mockStartLoadingEvents,
    });

    render(<CalendarPage />);

    const btnFabDelete = screen.getByRole("button", { name: "Borrar evento" });

    expect(btnFabDelete).toBeTruthy();
  });

  test("no debe de mostrarse FabDelete si no hay un evento activo", () => {
    render(<CalendarPage />);

    const btnFabDelete = screen.queryByRole("button", {
      name: "Borrar evento",
    });

    expect(btnFabDelete).toBeNull();
  });

  test("debe de guardarse la ultima vista en localStorage", () => {
    render(<CalendarPage />);

    expect(localStorage.getItem("lastView")).toBeNull();

    const btnDia = screen.getByRole("button", { name: "Día" });
    const btnSemana = screen.getByRole("button", { name: "Semana" });
    const btnMes = screen.getByRole("button", { name: "Mes" });
    const btnAgenda = screen.getByRole("button", { name: "Agenda" });

    fireEvent.click(btnDia);
    expect(localStorage.getItem("lastView")).toBe("day");

    fireEvent.click(btnSemana);
    expect(localStorage.getItem("lastView")).toBe("week");

    fireEvent.click(btnMes);
    expect(localStorage.getItem("lastView")).toBe("month");

    fireEvent.click(btnAgenda);
    expect(localStorage.getItem("lastView")).toBe("agenda");
  });
});
