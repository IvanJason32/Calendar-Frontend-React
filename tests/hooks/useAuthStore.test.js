import { act, renderHook, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";

import { useAuthStore } from "../../src/hooks/useAuthStore";
import { calendarApi } from "../../src/api";
import { authSlice, calendarSlice } from "../../src/store";
import {
  authenticatedState,
  initialState,
  notAuthenticatedState,
} from "../fixtures/authStates";
import { testUser } from "../fixtures/testUser";
import {
  calendarWithActiveEvent,
  initialState as calendarInitialState,
} from "../fixtures/calendarStates";

const getMockStore = (authState, calendarState = calendarInitialState) => {
  return configureStore({
    reducer: {
      auth: authSlice.reducer,
      calendar: calendarSlice.reducer,
    },
    preloadedState: {
      auth: { ...authState },
      calendar: { ...calendarState },
    },
  });
};

describe("Pruebas en useAuthStore", () => {
  beforeEach(() => localStorage.clear());

  afterEach(() => jest.restoreAllMocks());

  test("debe retornar los valores por defecto", () => {
    const mockStore = getMockStore(initialState);
    const { result } = renderHook(() => useAuthStore(), {
      wrapper: ({ children }) => (
        <Provider store={mockStore}>{children}</Provider>
      ),
    });

    expect(result.current).toEqual({
      status: "checking",
      user: null,
      errorMessage: null,
      checkAuthToken: expect.any(Function),
      startLogin: expect.any(Function),
      startLogout: expect.any(Function),
      startRegister: expect.any(Function),
    });
  });

  test("startLogin debe de realizar el login correctamente", async () => {
    const mockStore = getMockStore(initialState);
    const { result } = renderHook(() => useAuthStore(), {
      wrapper: ({ children }) => (
        <Provider store={mockStore}>{children}</Provider>
      ),
    });

    const { startLogin } = result.current;
    const { email, password } = testUser;

    const spy = jest.spyOn(calendarApi, "post").mockResolvedValue({
      data: {
        ok: true,
        user: { ...authenticatedState.user },
        token: "TEST-TOKEN",
      },
    });

    await act(async () => {
      await startLogin(email, password);
    });

    expect(spy).toHaveBeenCalledWith("/auth", { email, password });

    const { status, user, errorMessage } = result.current;

    expect(localStorage.getItem("token")).toBe("TEST-TOKEN");
    expect(localStorage.getItem("token-init-date")).toEqual(expect.any(String));
    expect({ status, user, errorMessage }).toEqual(authenticatedState);
  });

  test("startLogin debe fallar al realizar la autenticación", async () => {
    const mockStore = getMockStore(initialState);
    const { result } = renderHook(() => useAuthStore(), {
      wrapper: ({ children }) => (
        <Provider store={mockStore}>{children}</Provider>
      ),
    });

    const { startLogin } = result.current;
    const { email, password } = testUser;

    const spy = jest
      .spyOn(calendarApi, "post")
      .mockRejectedValue(new Error("401"));

    localStorage.setItem("token", "OLD-TOKEN");
    localStorage.setItem("token-init-date", "123");

    await act(async () => {
      await startLogin(email, password);
    });

    expect(spy).toHaveBeenCalledWith("/auth", { email, password });

    const { status, user, errorMessage } = result.current;

    expect(localStorage.getItem("token")).toBeNull();
    expect(localStorage.getItem("token-init-date")).toBeNull();
    expect({ status, user, errorMessage }).toEqual({
      status: "not-authenticated",
      user: null,
      errorMessage: "Credenciales invalidas",
    });

    await waitFor(() => {
      expect(result.current.errorMessage).toBeNull();
    });
  });

  test("startRegister debe de realizar el registro de un usuario correctamente", async () => {
    const mockStore = getMockStore(initialState);
    const { result } = renderHook(() => useAuthStore(), {
      wrapper: ({ children }) => (
        <Provider store={mockStore}>{children}</Provider>
      ),
    });

    const { startRegister } = result.current;
    const { name, email, password } = testUser;

    const spy = jest.spyOn(calendarApi, "post").mockResolvedValue({
      data: {
        ok: true,
        user: {
          ...authenticatedState.user,
        },
        token: "TEST-TOKEN",
      },
    });

    await act(async () => {
      await startRegister(name, email, password);
    });

    expect(spy).toHaveBeenCalledWith("/auth/new", { name, email, password });

    const { status, user, errorMessage } = result.current;

    expect(localStorage.getItem("token")).toBe("TEST-TOKEN");
    expect(localStorage.getItem("token-init-date")).toEqual(expect.any(String));
    expect({ status, user, errorMessage }).toEqual(authenticatedState);
  });

  test("startRegister debe fallar al crear el usuario nuevo", async () => {
    const mockStore = getMockStore(initialState);
    const { result } = renderHook(() => useAuthStore(), {
      wrapper: ({ children }) => (
        <Provider store={mockStore}>{children}</Provider>
      ),
    });

    const { startRegister } = result.current;
    const { name, email, password } = testUser;

    const spy = jest.spyOn(calendarApi, "post").mockRejectedValue({
      response: {
        data: {
          ok: false,
          msg: "Error al crear usuario",
        },
      },
    });

    localStorage.setItem("token", "OLD-TOKEN");
    localStorage.setItem("token-init-date", "123");

    await act(async () => {
      await startRegister(name, email, password);
    });

    expect(spy).toHaveBeenCalledWith("/auth/new", { name, email, password });

    const { status, user, errorMessage } = result.current;

    expect(localStorage.getItem("token")).toBeNull();
    expect(localStorage.getItem("token-init-date")).toBeNull();
    expect({ status, user, errorMessage }).toEqual({
      ...notAuthenticatedState,
      errorMessage: "Error al crear usuario",
    });

    await waitFor(() => {
      expect(result.current.errorMessage).toBeNull();
    });
  });

  test("startRegister debe fallar al crear el usuario nuevo, pero error.response no trae msg", async () => {
    const mockStore = getMockStore(initialState);
    const { result } = renderHook(() => useAuthStore(), {
      wrapper: ({ children }) => (
        <Provider store={mockStore}>{children}</Provider>
      ),
    });

    const { startRegister } = result.current;
    const { name, email, password } = testUser;

    const spy = jest.spyOn(calendarApi, "post").mockRejectedValue({
      response: {
        data: {
          ok: false,
        },
      },
    });

    localStorage.setItem("token", "OLD-TOKEN");
    localStorage.setItem("token-init-date", "123");

    await act(async () => {
      await startRegister(name, email, password);
    });

    expect(spy).toHaveBeenCalledWith("/auth/new", { name, email, password });

    const { status, user, errorMessage } = result.current;

    expect(localStorage.getItem("token")).toBeNull();
    expect(localStorage.getItem("token-init-date")).toBeNull();
    expect({ status, user, errorMessage }).toEqual({
      ...notAuthenticatedState,
      errorMessage: "Datos invalidos/incompletos",
    });

    await waitFor(() => {
      expect(result.current.errorMessage).toBeNull();
    });
  });

  test("startLogout debe cerrar sesion del usuario y limpiar el store del calendario", async () => {
    const mockStore = getMockStore(authenticatedState, calendarWithActiveEvent);
    const { result } = renderHook(() => useAuthStore(), {
      wrapper: ({ children }) => (
        <Provider store={mockStore}>{children}</Provider>
      ),
    });

    const { startLogout } = result.current;

    localStorage.setItem("token", "OLD-TOKEN");
    localStorage.setItem("token-init-date", "123");

    await act(async () => {
      await startLogout();
    });

    const { status, user, errorMessage } = result.current;

    expect(localStorage.getItem("token")).toBeNull();
    expect(localStorage.getItem("token-init-date")).toBeNull();
    expect({ status, user, errorMessage }).toEqual(notAuthenticatedState);
    expect(mockStore.getState().calendar).toEqual(calendarInitialState);
  });

  test("checkAuthToken debe cerrar la sesion y limpiar el localStorage cuando no hay token", async () => {
    const mockStore = getMockStore(initialState);
    const { result } = renderHook(() => useAuthStore(), {
      wrapper: ({ children }) => (
        <Provider store={mockStore}>{children}</Provider>
      ),
    });

    const { checkAuthToken } = result.current;

    const spy = jest.spyOn(calendarApi, "get").mockResolvedValue({});

    await act(async () => {
      await checkAuthToken();
    });

    expect(spy).not.toHaveBeenCalled();

    const { status, user, errorMessage } = result.current;

    expect(localStorage.getItem("token")).toBeNull();
    expect(localStorage.getItem("token-init-date")).toBeNull();
    expect({ status, user, errorMessage }).toEqual(notAuthenticatedState);
  });

  test("checkAuthToken debe iniciar sesion al tener un token valido", async () => {
    localStorage.setItem("token", "OLD-TOKEN");

    const mockStore = getMockStore(initialState);
    const { result } = renderHook(() => useAuthStore(), {
      wrapper: ({ children }) => (
        <Provider store={mockStore}>{children}</Provider>
      ),
    });

    const { checkAuthToken } = result.current;

    const spy = jest.spyOn(calendarApi, "get").mockResolvedValue({
      data: {
        ok: true,
        user: {
          ...authenticatedState.user,
        },
        token: "NEW-TOKEN",
      },
    });

    await act(async () => {
      await checkAuthToken();
    });

    expect(spy).toHaveBeenCalledWith("/auth/renew");

    const { status, user, errorMessage } = result.current;

    expect(localStorage.getItem("token")).toBe("NEW-TOKEN");
    expect(localStorage.getItem("token-init-date")).toEqual(expect.any(String));
    expect({ status, user, errorMessage }).toEqual(authenticatedState);
  });

  test("checkAuthToken debe fallar al tener un token invalido", async () => {
    localStorage.setItem("token", "INVALID-TOKEN");

    const mockStore = getMockStore(initialState);
    const { result } = renderHook(() => useAuthStore(), {
      wrapper: ({ children }) => (
        <Provider store={mockStore}>{children}</Provider>
      ),
    });

    const { checkAuthToken } = result.current;

    const spy = jest
      .spyOn(calendarApi, "get")
      .mockRejectedValue(new Error(401));

    await act(async () => {
      await checkAuthToken();
    });

    expect(spy).toHaveBeenCalledWith("/auth/renew");

    const { status, user, errorMessage } = result.current;

    expect(localStorage.getItem("token")).toBeNull();
    expect(localStorage.getItem("token-init-date")).toBeNull();
    expect({ status, user, errorMessage }).toEqual(notAuthenticatedState);
  });
});
