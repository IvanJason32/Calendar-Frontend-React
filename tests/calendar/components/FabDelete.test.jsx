import { fireEvent, render, screen } from "@testing-library/react";
import { FabDelete } from "../../../src/calendar/components/FabDelete";
import { useCalendarStore } from "../../../src/hooks";

jest.mock("../../../src/hooks/useCalendarStore");

describe("Pruebas en <FabDelete />", () => {
  const mockStartDeletingEvent = jest.fn();

  beforeEach(() => jest.clearAllMocks());

  test("debe renderizar el componente correctamente", () => {
    useCalendarStore.mockReturnValue({
      startDeletingEvent: mockStartDeletingEvent,
    });

    render(<FabDelete />);

    const btnDelete = screen.getByLabelText("Borrar evento");
    expect(btnDelete).toBeTruthy();
  });

  test("debe de llamarse startDeletingEvent al presionar el boton", () => {
    useCalendarStore.mockReturnValue({
      startDeletingEvent: mockStartDeletingEvent,
    });

    render(<FabDelete />);

    const btnDelete = screen.getByLabelText("Borrar evento");
    fireEvent.click(btnDelete);

    expect(mockStartDeletingEvent).toHaveBeenCalledTimes(1);
  });
});
