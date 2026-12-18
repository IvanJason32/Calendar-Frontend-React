import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import ReactModal from "react-modal";
import Swal from "sweetalert2";
import { useCalendarStore, useUiStore } from "../../../src/hooks";
import { CalendarModal } from "../../../src/calendar/components/CalendarModal";
import { calendarWithActiveEvent } from "../../fixtures/calendarStates";

jest.mock("../../../src/hooks/useUiStore");
jest.mock("../../../src/hooks/useCalendarStore");

describe("Pruebas en <CalendarModal />", () => {
  const mockOnCloseModal = jest.fn();
  const mockStartSavingEvent = jest.fn();

  beforeAll(() => {
    ReactModal.setAppElement(document.createElement("div"));
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("no debe de mostrarse el modal si isOpenDateModal es false", () => {
    useUiStore.mockReturnValue({
      isOpenDateModal: false,
      onCloseModal: mockOnCloseModal,
    });
    useCalendarStore.mockReturnValue({
      activeEvent: null,
      startSavingEvent: mockStartSavingEvent,
    });

    render(<CalendarModal />);

    expect(screen.queryByText("Nuevo evento")).toBeNull();
  });

  test("debe de mostrarse el modal si isOpenDateModal es true", () => {
    useUiStore.mockReturnValue({
      isOpenDateModal: true,
      onCloseModal: mockOnCloseModal,
    });
    useCalendarStore.mockReturnValue({
      activeEvent: null,
      startSavingEvent: mockStartSavingEvent,
    });

    render(<CalendarModal />);

    expect(screen.getByText("Nuevo evento")).toBeTruthy();
  });

  test("deben de precargarse los datos de ActiveEvent si este es diferente a null", () => {
    useUiStore.mockReturnValue({
      isOpenDateModal: true,
      onCloseModal: mockOnCloseModal,
    });
    useCalendarStore.mockReturnValue({
      activeEvent: calendarWithActiveEvent.activeEvent,
      startSavingEvent: mockStartSavingEvent,
    });

    render(<CalendarModal />);

    const inputTitulo = screen.getByPlaceholderText("Título del evento");
    const inputDetalle = screen.getByPlaceholderText("Notas");

    expect(inputTitulo.value).toBe("Evento #2");
    expect(inputDetalle.value).toBe("Notas del evento #2");
  });

  test("debe saltar el Swal error si al hacer el submit la fecha de inicio es mayor a la fecha de termino", () => {
    useUiStore.mockReturnValue({
      isOpenDateModal: true,
      onCloseModal: mockOnCloseModal,
    });
    useCalendarStore.mockReturnValue({
      activeEvent: {
        ...calendarWithActiveEvent.activeEvent,
        start: "2026-12-06T12:00:00.000Z",
        end: "2026-12-06T10:00:00.000Z",
      },
      startSavingEvent: mockStartSavingEvent,
    });

    const spySwal = jest.spyOn(Swal, "fire").mockImplementation(() => {});

    render(<CalendarModal />);

    const btnSubmit = screen.getByRole("button", { name: "Guardar" });
    fireEvent.click(btnSubmit);

    expect(spySwal).toHaveBeenCalledWith(
      "Fechas invalidas",
      "La fecha y hora de fin debe ser mayor a la fecha y hora de inicio",
      "error",
    );

    expect(mockStartSavingEvent).not.toHaveBeenCalled();
    expect(mockOnCloseModal).not.toHaveBeenCalled();
  });

  test("debe saltar el Swal error si al hacer el submit ambas fechas son iguales", () => {
    useUiStore.mockReturnValue({
      isOpenDateModal: true,
      onCloseModal: mockOnCloseModal,
    });
    useCalendarStore.mockReturnValue({
      activeEvent: {
        ...calendarWithActiveEvent.activeEvent,
        start: "2026-12-06T10:00:00.000Z",
        end: "2026-12-06T10:00:00.000Z",
      },
      startSavingEvent: mockStartSavingEvent,
    });

    const spySwal = jest.spyOn(Swal, "fire").mockImplementation(() => {});

    render(<CalendarModal />);

    const btnSubmit = screen.getByRole("button", { name: "Guardar" });
    fireEvent.click(btnSubmit);

    expect(spySwal).toHaveBeenCalledWith(
      "Fechas invalidas",
      "La fecha y hora de fin debe ser mayor a la fecha y hora de inicio",
      "error",
    );

    expect(mockStartSavingEvent).not.toHaveBeenCalled();
    expect(mockOnCloseModal).not.toHaveBeenCalled();
  });

  test('debe de saltar console.error y agregar el classname "is-invalid" al input title al hacer el submit con el input title vacio', () => {
    useUiStore.mockReturnValue({
      isOpenDateModal: true,
      onCloseModal: mockOnCloseModal,
    });
    useCalendarStore.mockReturnValue({
      activeEvent: {
        ...calendarWithActiveEvent.activeEvent,
        title: "",
      },
      startSavingEvent: mockStartSavingEvent,
    });

    const consoleSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    render(<CalendarModal />);

    const titleInput = screen.getByPlaceholderText("Título del evento");

    expect(titleInput.classList).not.toContain("is-invalid");

    const btnSubmit = screen.getByRole("button", { name: "Guardar" });
    fireEvent.click(btnSubmit);

    expect(consoleSpy).toHaveBeenCalledWith("El titulo es obligatorio");
    expect(titleInput.classList).toContain("is-invalid");
    expect(mockStartSavingEvent).not.toHaveBeenCalled();
    expect(mockOnCloseModal).not.toHaveBeenCalled();
  });

  test("debe de llamarse startSavingEvent y onCloseModal al hacer el submit", async () => {
    useUiStore.mockReturnValue({
      isOpenDateModal: true,
      onCloseModal: mockOnCloseModal,
    });
    useCalendarStore.mockReturnValue({
      activeEvent: calendarWithActiveEvent.activeEvent,
      startSavingEvent: mockStartSavingEvent,
    });

    render(<CalendarModal />);

    const btnSubmit = screen.getByRole("button", { name: "Guardar" });
    fireEvent.click(btnSubmit);

    expect(mockStartSavingEvent).toHaveBeenCalledWith(
      calendarWithActiveEvent.activeEvent,
    );
    expect(mockStartSavingEvent).toHaveBeenCalledTimes(1);

    await waitFor(() => {
      expect(mockOnCloseModal).toHaveBeenCalled();
      expect(mockOnCloseModal).toHaveBeenCalledTimes(1);
    });
  });

  test("debe de llamarse onCloseModal si se presiona la key 'Escape'con el modal abierto", () => {
    useUiStore.mockReturnValue({
      isOpenDateModal: true,
      onCloseModal: mockOnCloseModal,
    });
    useCalendarStore.mockReturnValue({
      activeEvent: calendarWithActiveEvent.activeEvent,
      startSavingEvent: mockStartSavingEvent,
    });

    render(<CalendarModal />);

    const calendarDialog = screen.getByRole("dialog");
    fireEvent.keyDown(calendarDialog, { code: "Escape" });

    expect(mockOnCloseModal).toHaveBeenCalled();
  });
});
