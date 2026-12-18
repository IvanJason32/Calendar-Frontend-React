import { useDispatch, useSelector } from "react-redux";
import {
  onAddNewEvent,
  onDeleteEvent,
  onLoadEvents,
  onSetActiveEvent,
  onUpdateEvent,
} from "../store";
import { converEventToDateEvent } from "../helpers";
import { calendarApi } from "../api";
import Swal from "sweetalert2";

export const useCalendarStore = () => {
  const { events, activeEvent } = useSelector((state) => state.calendar);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const setActiveEvent = (calendarEvent) => {
    const eventMapped = {
      ...calendarEvent,
      start: new Date(calendarEvent.start).toISOString(),
      end: new Date(calendarEvent.end).toISOString(),
    };
    dispatch(onSetActiveEvent(eventMapped));
  };

  const startSavingEvent = async (calendarEvent) => {
    const eventMapped = {
      ...calendarEvent,
      start: new Date(calendarEvent.start).toISOString(),
      end: new Date(calendarEvent.end).toISOString(),
    };

    try {
      if (eventMapped.id) {
        await calendarApi.put(`/events/${calendarEvent.id}`, calendarEvent);
        dispatch(onUpdateEvent({ ...eventMapped, user }));
        return;
      }

      const { data } = await calendarApi.post("/events", calendarEvent);
      dispatch(onAddNewEvent({ ...eventMapped, id: data.event.id, user }));
    } catch (error) {
      console.error(error);
      Swal.fire("Error al actualizar", error.response.data.msg, "error");
    }
  };

  const startDeletingEvent = async () => {
    try {
      await calendarApi.delete(`/events/${activeEvent.id}`);
      dispatch(onDeleteEvent());
    } catch (error) {
      console.error(error);
      Swal.fire("Error al eliminar", error.response.data.msg, "error");
    }
  };

  const startLoadingEvents = async () => {
    try {
      const { data } = await calendarApi.get("/events");
      dispatch(onLoadEvents(data.events));
    } catch (error) {
      console.error("Error al cargar los eventos", error);
    }
  };

  return {
    events: converEventToDateEvent(events),
    activeEvent,

    setActiveEvent,
    startDeletingEvent,
    startLoadingEvents,
    startSavingEvent,
  };
};
