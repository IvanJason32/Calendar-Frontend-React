import { converEventToDateEvent } from "../../src/helpers/converEventToDateEvent";
import { events } from "../fixtures/calendarStates";

describe("Pruebas en converEventToDateEvent", () => {
  test("debe cambiar start, end a Date", () => {
    const eventsMapped = converEventToDateEvent(events);

    expect(eventsMapped).toEqual([
      {
        ...events[0],
        start: new Date("2026-12-05T08:00:00.000Z"),
        end: new Date("2026-12-05T10:00:00.000Z"),
      },
      {
        ...events[1],
        start: new Date("2026-12-06T08:00:00.000Z"),
        end: new Date("2026-12-06T10:00:00.000Z"),
      },
    ]);

    expect(events[0].start).toBe("2026-12-05T08:00:00.000Z");
    expect(events[0].end).toBe("2026-12-05T10:00:00.000Z");
  });

  test("debe retornar un arreglo vacio si no se envia argumento", () => {
    const eventsMapped = converEventToDateEvent();

    expect(eventsMapped).toEqual([]);
  });
});
