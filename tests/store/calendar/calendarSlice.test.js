import {
  calendarSlice,
  onAddNewEvent,
  onDeleteEvent,
  onLoadEvents,
  onLogoutCalendar,
  onSetActiveEvent,
  onUpdateEvent,
} from "../../../src/store/calendar/calendarSlice";
import {
  calendarWithActiveEvent,
  calendarWithEvents,
  events,
  initialState,
} from "../../fixtures/calendarStates";

describe("Pruebas en calendarSlice", () => {
  test("debe de tener el nombre correcto", () => {
    expect(calendarSlice.name).toBe("calendar");
  });

  test("debe de retornar el estado por defecto", () => {
    expect(calendarSlice.getInitialState()).toEqual(initialState);
  });

  test("onSetActiveEvent debe de activar el evento", () => {
    const state = calendarSlice.reducer(
      calendarWithEvents,
      onSetActiveEvent({ ...events[0] }),
    );

    expect(state.activeEvent).toEqual(events[0]);
  });

  test("onAddNewEvent debe de agregar un nuevo evento", () => {
    const newEvent = {
      id: "3",
      title: "Evento #3",
      notes: "Notas del evento #3",
      start: "2026-12-06 08:00:00",
      end: "2026-12-06 10:00:00",
    };

    const state = calendarSlice.reducer(
      calendarWithActiveEvent,
      onAddNewEvent(newEvent),
    );

    expect(state.events).toEqual([...events, newEvent]);
    expect(state.activeEvent).toBeNull();
  });

  test("onUpdateEvent debe de actualizar un evento existente", () => {
    const updateEvent = {
      id: "2",
      title: "Evento #2 actualizado!!",
      notes: "Notas del evento #2 actualizado!!1",
      start: "2026-12-06 12:00:00",
      end: "2026-12-06 14:30:00",
    };

    const state = calendarSlice.reducer(
      calendarWithActiveEvent,
      onUpdateEvent(updateEvent),
    );

    expect(state.events).toEqual([events[0], updateEvent]);
    expect(state.activeEvent).toBeNull();
  });

  test("onDeleteEvent debe de eliminar un evento", () => {
    const state = calendarSlice.reducer(
      calendarWithActiveEvent,
      onDeleteEvent(),
    );

    expect(state.events).toEqual([events[0]]);
    expect(state.activeEvent).toBeNull();
  });

  test("onLoadEvents debe de cargar los eventos", () => {
    const state = calendarSlice.reducer(initialState, onLoadEvents(events));

    expect(state.isLoadingEvents).toBe(false);
    expect(state.events).toEqual(events);

    const newState = calendarSlice.reducer(state, onLoadEvents(events));

    expect(newState.events.length).toBe(events.length);
  });

  test("onLogoutCalendar debe de limpiar el estado", () => {
    const state = calendarSlice.reducer(
      calendarWithActiveEvent,
      onLogoutCalendar(),
    );

    expect(state).toEqual(initialState);
  });
});
