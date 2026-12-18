export const events = [
  {
    id: "1",
    title: "Evento #1",
    notes: "Notas del evento #1",
    start: "2026-12-05T08:00:00.000Z",
    end: "2026-12-05T10:00:00.000Z",
  },
  {
    id: "2",
    title: "Evento #2",
    notes: "Notas del evento #2",
    start: "2026-12-06T08:00:00.000Z",
    end: "2026-12-06T10:00:00.000Z",
  },
];

export const initialState = {
  isLoadingEvents: true,
  events: [],
  activeEvent: null,
};

export const calendarWithEvents = {
  isLoadingEvents: true,
  events: [...events],
  activeEvent: null,
};

export const calendarWithActiveEvent = {
  isLoadingEvents: true,
  events: [...events],
  activeEvent: { ...events[1] },
};
