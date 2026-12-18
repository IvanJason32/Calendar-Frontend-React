import { getMessageES } from "../../src/helpers/getMessageES";

describe("Pruebas en getMessageES", () => {
  test("debe de regresar los valores por defecto", () => {
    const data = getMessageES();

    expect(data).toEqual({
      allDay: "Todo el día",
      previous: "<",
      next: ">",
      today: "Hoy",
      month: "Mes",
      week: "Semana",
      day: "Día",
      agenda: "Agenda",
      date: "Fecha",
      time: "Hora",
      event: "Evento",
      noEventsInRange: "No hay eventos en este rango",
      showMore: expect.any(Function),
    });
  });

  test("showMore debe retornar el string con el valor pasado", () => {
    const data = getMessageES();

    expect(data.showMore(7)).toBe("+ Ver más (7)");
  });
});
