import { act, renderHook } from "@testing-library/react";
import { useUiStore } from "../../src/hooks/useUiStore";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { uiSlice } from "../../src/store";

const getMockStore = (initialState) => {
  return configureStore({
    reducer: {
      ui: uiSlice.reducer,
    },
    preloadedState: {
      ui: { ...initialState },
    },
  });
};

describe("Pruebas en useUiStore", () => {
  test("debe de regresar los valores por defecto", () => {
    const mockStore = getMockStore({ isOpenDateModal: false });
    const { result } = renderHook(() => useUiStore(), {
      wrapper: ({ children }) => (
        <Provider store={mockStore}>{children}</Provider>
      ),
    });

    expect(result.current).toEqual({
      isOpenDateModal: false,
      onOpenModal: expect.any(Function),
      onCloseModal: expect.any(Function),
    });
  });

  test("onOpenModal debe de cambiar isOpenDateModal a true", () => {
    const mockStore = getMockStore({ isOpenDateModal: false });
    const { result } = renderHook(() => useUiStore(), {
      wrapper: ({ children }) => (
        <Provider store={mockStore}>{children}</Provider>
      ),
    });

    const { onOpenModal } = result.current;

    act(() => {
      onOpenModal();
    });

    expect(result.current.isOpenDateModal).toBe(true);
  });

  test("onCloseModal debe de cambiar isOpenDateModal a false", () => {
    const mockStore = getMockStore({ isOpenDateModal: true });
    const { result } = renderHook(() => useUiStore(), {
      wrapper: ({ children }) => (
        <Provider store={mockStore}>{children}</Provider>
      ),
    });

    const { onCloseModal } = result.current;

    act(() => {
      onCloseModal();
    });

    expect(result.current.isOpenDateModal).toBe(false);
  });
});
