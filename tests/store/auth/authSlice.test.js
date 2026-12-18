import {
  authSlice,
  clearErrorMessage,
  onChecking,
  onLogin,
  onLogout,
} from "../../../src/store/auth/authSlice";
import {
  authenticatedState,
  initialState,
  notAuthenticatedState,
} from "../../fixtures/authStates";

describe("Pruebas en authSlice", () => {
  test("debe de tener el nombre correcto", () => {
    expect(authSlice.name).toBe("auth");
  });

  test("debe de retornar el estado por defecto", () => {
    expect(authSlice.getInitialState()).toEqual(initialState);
  });

  test("onChecking debe de cambiar el estado a checking", () => {
    const state = authSlice.reducer(authenticatedState, onChecking());

    expect(state).toEqual(initialState);
  });

  test("onLogin debe de realizar el login", () => {
    const state = authSlice.reducer(
      initialState,
      onLogin({ user: authenticatedState.user }),
    );

    expect(state).toEqual(authenticatedState);
  });

  test("onLogout debe de realizar el logout", () => {
    const state = authSlice.reducer(
      authenticatedState,
      onLogout({ errorMessage: null }),
    );

    expect(state).toEqual(notAuthenticatedState);
  });

  test("onLogout debe de realizar el logout con errorMessage", () => {
    const errorMessage = "Ocurrio un error!!";
    const state = authSlice.reducer(
      authenticatedState,
      onLogout({ errorMessage }),
    );

    expect(state).toEqual({
      ...notAuthenticatedState,
      errorMessage,
    });
  });

  test("onLogout llamado sin argumentos debe dar error", () => {
    expect(() => authSlice.reducer(authenticatedState, onLogout())).toThrow();
  });

  test("clearErrorMessage debe de limpiar el errorMessage", () => {
    const errorMessage = "Ocurrio un error!!";
    const state = authSlice.reducer(
      authenticatedState,
      onLogout({ errorMessage }),
    );

    const newState = authSlice.reducer(state, clearErrorMessage());

    expect(newState).toEqual({ ...state, errorMessage: null });
  });
});
