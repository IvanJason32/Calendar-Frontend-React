import { act, renderHook } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";

import { useCalendarStore } from "../../src/hooks/useCalendarStore";
import { authSlice, calendarSlice } from "../../src/store";
import {
  calendarWithEvents,
  initialState,
  events as calendarEvents,
  calendarWithActiveEvent,
} from "../fixtures/calendarStates";
import {
  authenticatedState,
  initialState as authInitialState,
} from "../fixtures/authStates";
import { calendarApi } from "../../src/api";
import Swal from "sweetalert2";

const getMockStore = (calendarState, authState = authInitialState) => {
  return configureStore({
    reducer: {
      calendar: calendarSlice.reducer,
      auth: authSlice.reducer,
    },
    preloadedState: {
      calendar: { ...calendarState },
      auth: { ...authState },
    },
  });
};

describe("Pruebas para useCalendarStore", () => {
  afterEach(() => jest.restoreAllMocks());

  test("debe de regresar los valores por defecto", () => {
    const mockStore = getMockStore(initialState);
    const { result } = renderHook(() => useCalendarStore(), {
      wrapper: ({ children }) => (
        <Provider store={mockStore}>{children}</Provider>
      ),
    });

    expect(result.current).toEqual({
      events: [],
      activeEvent: null,
      setActiveEvent: expect.any(Function),
      startDeletingEvent: expect.any(Function),
      startLoadingEvents: expect.any(Function),
      startSavingEvent: expect.any(Function),
    });
  });

  test("setActiveEvent debe de activar el evento", () => {
    const mockStore = getMockStore(calendarWithEvents);
    const { result } = renderHook(() => useCalendarStore(), {
      wrapper: ({ children }) => (
        <Provider store={mockStore}>{children}</Provider>
      ),
    });

    const { setActiveEvent } = result.current;

    act(() => {
      setActiveEvent(calendarEvents[1]);
    });

    const { activeEvent } = result.current;

    expect({ activeEvent }).toEqual({
      activeEvent: calendarEvents[1],
    });
  });

  test("startLoadingEvents debe de cargar los eventos correctamente", async () => {
    const mockStore = getMockStore(initialState);
    const { result } = renderHook(() => useCalendarStore(), {
      wrapper: ({ children }) => (
        <Provider store={mockStore}>{children}</Provider>
      ),
    });

    const { startLoadingEvents } = result.current;

    const spy = jest.spyOn(calendarApi, "get").mockResolvedValue({
      data: {
        events: [...calendarEvents],
      },
    });

    await act(async () => {
      await startLoadingEvents();
    });

    expect(spy).toHaveBeenCalledWith("/events");

    const { events } = result.current;

    expect(mockStore.getState().calendar.isLoadingEvents).toBe(false);
    expect(events).toEqual([
      {
        ...calendarEvents[0],
        start: new Date("2026-12-05T08:00:00.000Z"),
        end: new Date("2026-12-05T10:00:00.000Z"),
      },
      {
        ...calendarEvents[1],
        start: new Date("2026-12-06T08:00:00.000Z"),
        end: new Date("2026-12-06T10:00:00.000Z"),
      },
    ]);
  });

  test("startLoadingEvents debe fallar al cargar los eventos", async () => {
    const mockStore = getMockStore(calendarWithEvents);
    const { result } = renderHook(() => useCalendarStore(), {
      wrapper: ({ children }) => (
        <Provider store={mockStore}>{children}</Provider>
      ),
    });

    const { startLoadingEvents } = result.current;

    const spy = jest
      .spyOn(calendarApi, "get")
      .mockRejectedValue(new Error(401));

    const consoleSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    await act(async () => {
      await startLoadingEvents();
    });

    expect(spy).toHaveBeenCalledWith("/events");
    expect(consoleSpy).toHaveBeenCalledWith(
      "Error al cargar los eventos",
      expect.any(Error),
    );
    expect(mockStore.getState().calendar).toEqual(calendarWithEvents);
  });

  test("startDeletingEvent debe eliminar el evento correctamente", async () => {
    const mockStore = getMockStore(calendarWithActiveEvent);
    const { result } = renderHook(() => useCalendarStore(), {
      wrapper: ({ children }) => (
        <Provider store={mockStore}>{children}</Provider>
      ),
    });

    const { startDeletingEvent } = result.current;

    const spy = jest.spyOn(calendarApi, "delete").mockResolvedValue({});

    await act(async () => {
      await startDeletingEvent();
    });

    expect(spy).toHaveBeenCalledWith(
      `/events/${calendarWithActiveEvent.activeEvent.id}`,
    );
    expect(mockStore.getState().calendar).toEqual({
      ...calendarWithActiveEvent,
      events: [calendarEvents[0]],
      activeEvent: null,
    });
  });

  test("startDeletingEvent debe fallar al eliminar el evento", async () => {
    const mockStore = getMockStore(calendarWithActiveEvent);
    const { result } = renderHook(() => useCalendarStore(), {
      wrapper: ({ children }) => (
        <Provider store={mockStore}>{children}</Provider>
      ),
    });

    const { startDeletingEvent } = result.current;

    const error = {
      response: {
        data: {
          msg: "Ocurrio un error!!",
        },
      },
    };
    const spy = jest.spyOn(calendarApi, "delete").mockRejectedValue(error);

    const swalSpy = jest.spyOn(Swal, "fire").mockImplementation(() => {});

    const consoleSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    await act(async () => {
      await startDeletingEvent();
    });

    expect(spy).toHaveBeenCalledWith(
      `/events/${calendarWithActiveEvent.activeEvent.id}`,
    );
    expect(swalSpy).toHaveBeenCalledWith(
      "Error al eliminar",
      "Ocurrio un error!!",
      "error",
    );
    expect(consoleSpy).toHaveBeenCalledWith(error);
    expect(mockStore.getState().calendar).toEqual(calendarWithActiveEvent);
  });

  test("startSavingEvent debe crear un evento correctamente", async () => {
    const mockStore = getMockStore(calendarWithActiveEvent, authenticatedState);
    const { result } = renderHook(() => useCalendarStore(), {
      wrapper: ({ children }) => (
        <Provider store={mockStore}>{children}</Provider>
      ),
    });

    const { startSavingEvent } = result.current;

    const newEvent = {
      title: "Evento #3",
      notes: "Notas del evento #3",
      start: new Date("2026-12-07T08:00:00.000Z"),
      end: new Date("2026-12-07T10:00:00.000Z"),
    };

    const newId = "3";
    const postSpy = jest.spyOn(calendarApi, "post").mockResolvedValue({
      data: {
        event: { id: newId },
      },
    });
    const putSpy = jest.spyOn(calendarApi, "put").mockResolvedValue({});

    await act(async () => {
      await startSavingEvent(newEvent);
    });

    const user = authenticatedState.user;

    expect(putSpy).not.toHaveBeenCalled();
    expect(postSpy).toHaveBeenCalledWith("/events", newEvent);
    expect(mockStore.getState().calendar).toEqual({
      ...calendarWithActiveEvent,
      events: [
        ...calendarEvents,
        {
          ...newEvent,
          start: "2026-12-07T08:00:00.000Z",
          end: "2026-12-07T10:00:00.000Z",
          id: newId,
          user,
        },
      ],
      activeEvent: null,
    });
  });

  test("startSavingEvent debe actualizar un evento correctamente", async () => {
    const mockStore = getMockStore(calendarWithActiveEvent, authenticatedState);
    const { result } = renderHook(() => useCalendarStore(), {
      wrapper: ({ children }) => (
        <Provider store={mockStore}>{children}</Provider>
      ),
    });

    const { startSavingEvent } = result.current;

    const updateEvent = {
      id: "2",
      title: "Evento #2 actualizado!!",
      notes: "Notas del evento #2 actualizado!!!",
      start: new Date("2026-12-07T08:00:00.000Z"),
      end: new Date("2026-12-07T10:00:00.000Z"),
    };

    const putSpy = jest.spyOn(calendarApi, "put").mockResolvedValue({});
    const postSpy = jest.spyOn(calendarApi, "post").mockResolvedValue({});

    await act(async () => {
      await startSavingEvent(updateEvent);
    });

    const user = authenticatedState.user;

    expect(postSpy).not.toHaveBeenCalled();
    expect(putSpy).toHaveBeenCalledWith(
      `/events/${updateEvent.id}`,
      updateEvent,
    );
    expect(mockStore.getState().calendar).toEqual({
      ...calendarWithActiveEvent,
      events: [
        { ...calendarEvents[0] },
        {
          ...updateEvent,
          start: "2026-12-07T08:00:00.000Z",
          end: "2026-12-07T10:00:00.000Z",
          user,
        },
      ],
      activeEvent: null,
    });
  });

  test("startSavingEvent debe fallar al actualizar un evento", async () => {
    const mockStore = getMockStore(calendarWithActiveEvent, authenticatedState);
    const { result } = renderHook(() => useCalendarStore(), {
      wrapper: ({ children }) => (
        <Provider store={mockStore}>{children}</Provider>
      ),
    });

    const { startSavingEvent } = result.current;

    const updateEvent = {
      id: "2",
      title: "Evento #2 actualizado!!",
      notes: "Notas del evento #2 actualizado!!!",
      start: new Date("2026-12-07T08:00:00.000Z"),
      end: new Date("2026-12-07T10:00:00.000Z"),
    };

    const error = {
      response: {
        data: {
          msg: "Ocurrio un error!!",
        },
      },
    };
    const putSpy = jest.spyOn(calendarApi, "put").mockRejectedValue(error);
    const postSpy = jest.spyOn(calendarApi, "post").mockRejectedValue({});

    const swalSpy = jest.spyOn(Swal, "fire").mockImplementation(() => {});

    const consoleSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    await act(async () => {
      await startSavingEvent(updateEvent);
    });

    expect(putSpy).toHaveBeenCalledWith(
      `/events/${updateEvent.id}`,
      updateEvent,
    );
    expect(postSpy).not.toHaveBeenCalled();
    expect(swalSpy).toHaveBeenCalledWith(
      "Error al actualizar",
      "Ocurrio un error!!",
      "error",
    );
    expect(consoleSpy).toHaveBeenCalledWith(error);

    expect(mockStore.getState().calendar).toEqual(calendarWithActiveEvent);
  });
});
