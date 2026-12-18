import calendarApi from "../../src/api/calendarApi";

describe("Pruebas en el calendarApi", () => {
  beforeEach(() => localStorage.clear());

  test("debe de tener la configuración por defecto", () => {
    expect(calendarApi.defaults.baseURL).toBeTruthy();
    expect(calendarApi.defaults.baseURL).toBe(process.env.VITE_API_URL);
  });

  test("debe de tener x-token en el header de todas las peticiones", async () => {
    const testToken = "test-token-123";
    localStorage.setItem("token", testToken);

    const result = await calendarApi.get("/test-endpoint", {
      adapter: async (config) => ({
        data: {},
        status: 200,
        statusText: "OK",
        headers: {},
        config,
      }),
    });

    expect(result.config.headers["x-token"]).toBe(testToken);
  });
});
