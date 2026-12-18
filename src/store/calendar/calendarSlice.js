import { createSlice } from "@reduxjs/toolkit";
// import { addHours } from "date-fns";

// const tempEvents = {
//   id: new Date().getTime(),
//   title: "Titulo del evento",
//   notes: "Notas del evento",
//   start: new Date().toISOString(),
//   end: addHours(new Date(), 2).toISOString(),
//   bgColor: "#2a2a2a",
//   user: {
//     _id: "123456",
//     name: "Jason Estrada",
//   },
// };

export const calendarSlice = createSlice({
  name: "calendar",
  initialState: {
    isLoadingEvents: true,
    events: [],
    activeEvent: null,
  },
  reducers: {
    onSetActiveEvent: (state, { payload }) => {
      state.activeEvent = payload;
    },
    onAddNewEvent: (state, { payload }) => {
      state.events.push(payload);
      state.activeEvent = null;
    },
    onUpdateEvent: (state, { payload }) => {
      state.events = state.events.map((event) => {
        if (event.id === payload.id) return payload;
        return event;
      });
      state.activeEvent = null;
    },
    onDeleteEvent: (state) => {
      state.events = state.events.filter(
        (event) => event.id !== state.activeEvent.id,
      );
      state.activeEvent = null;
    },
    onLoadEvents: (state, { payload = [] }) => {
      state.isLoadingEvents = false;
      payload.forEach((eventDB) => {
        const exists = state.events.some((event) => eventDB.id === event.id);
        if (!exists) {
          state.events.push(eventDB);
        }
      });
    },
    onLogoutCalendar: (state) => {
      state.isLoadingEvents = true;
      state.events = [];
      state.activeEvent = null;
    },
  },
});

export const {
  onAddNewEvent,
  onDeleteEvent,
  onLoadEvents,
  onLogoutCalendar,
  onSetActiveEvent,
  onUpdateEvent,
} = calendarSlice.actions;
