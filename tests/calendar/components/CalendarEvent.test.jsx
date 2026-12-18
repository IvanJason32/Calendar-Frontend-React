import { render, screen } from "@testing-library/react";
import { CalendarEvent } from "../../../src/calendar/components/CalendarEvent";

describe("Pruebas en <CalendarEvent />", () => {
  test("debe de renderizarse correctamente", () => {
    const dataEvent = {
      title: "Title Test",
      user: { name: "Name Test" },
    };

    render(<CalendarEvent event={dataEvent} />);

    expect(screen.getByText("Title Test")).toBeTruthy();
    expect(screen.getByText("- Name Test")).toBeTruthy();
  });
});
