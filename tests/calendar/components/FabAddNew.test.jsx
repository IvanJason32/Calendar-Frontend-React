import { fireEvent, render, screen } from "@testing-library/react";
import { FabAddNew } from "../../../src/calendar/components/FabAddNew";
import { useCalendarStore, useUiStore } from "../../../src/hooks";

jest.mock("../../../src/hooks/useUiStore");
jest.mock("../../../src/hooks/useCalendarStore");

describe("Pruebas en <FabAddNew />", () => {
  const mockOnOpenModal = jest.fn();
  const mockSetActiveEvent = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    useUiStore.mockReturnValue({
      onOpenModal: mockOnOpenModal,
    });

    useCalendarStore.mockReturnValue({
      setActiveEvent: mockSetActiveEvent,
    });
  });

  afterEach(() => jest.useRealTimers());

  test("debe de renderizar el componente correctamente", () => {
    render(<FabAddNew />);

    const btnAddNew = screen.getByLabelText("btn-add-new");
    expect(btnAddNew).toBeTruthy();
  });

  test("debe de llamar a setActiveEvent y onOpenModal al presionar el boton", () => {
    jest.useFakeTimers().setSystemTime(new Date("2026-12-07T08:00:00.000Z"));
    render(<FabAddNew />);

    const btnAddNew = screen.getByLabelText("btn-add-new");
    fireEvent.click(btnAddNew);

    expect(mockSetActiveEvent).toHaveBeenCalledWith({
      title: "",
      notes: "",
      start: new Date("2026-12-07T08:00:00.000Z"),
      end: new Date("2026-12-07T10:00:00.000Z"),
    });
    expect(mockOnOpenModal).toHaveBeenCalledTimes(1);
  });
});
