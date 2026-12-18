import {
  onCloseDateModal,
  onOpenDateModal,
  uiSlice,
} from "../../../src/store/ui/uiSlice";

describe("Pruebas en uiSlice", () => {
  test("debe tener el nombre correcto", () => {
    expect(uiSlice.name).toBe("ui");
  });

  test("debe de regresar el estado por defecto", () => {
    expect(uiSlice.getInitialState()).toEqual({
      isOpenDateModal: false,
    });
  });

  test("debe de cambiar isOpenDateModal correctamente", () => {
    let state = uiSlice.getInitialState();
    state = uiSlice.reducer(state, onOpenDateModal());

    expect(state.isOpenDateModal).toBe(true);

    state = uiSlice.reducer(state, onCloseDateModal());

    expect(state.isOpenDateModal).toBe(false);
  });
});
