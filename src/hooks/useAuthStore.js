import { useDispatch, useSelector } from "react-redux";
import {
  clearErrorMessage,
  onChecking,
  onLogin,
  onLogout,
  onLogoutCalendar,
} from "../store";
import { calendarApi } from "../api";

export const useAuthStore = () => {
  const { status, user, errorMessage } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const startLogin = async (email, password) => {
    dispatch(onChecking());
    try {
      const { data } = await calendarApi.post("/auth", { email, password });
      localStorage.setItem("token", data.token);
      localStorage.setItem("token-init-date", new Date().getTime());

      dispatch(onLogin({ user: data.user }));
      // eslint-disable-next-line no-unused-vars
    } catch (error) {
      localStorage.clear();
      dispatch(onLogout({ errorMessage: "Credenciales invalidas" }));
      setTimeout(() => {
        dispatch(clearErrorMessage());
      }, 10);
    }
  };

  const startRegister = async (name, email, password) => {
    dispatch(onChecking());
    try {
      const { data } = await calendarApi.post("/auth/new", {
        name,
        email,
        password,
      });
      localStorage.setItem("token", data.token);
      localStorage.setItem("token-init-date", new Date().getTime());

      dispatch(onLogin({ user: data.user }));
    } catch (error) {
      localStorage.clear();
      dispatch(
        onLogout({
          errorMessage:
            error.response.data.msg || "Datos invalidos/incompletos",
        }),
      );
      setTimeout(() => {
        dispatch(clearErrorMessage());
      }, 10);
    }
  };

  const startLogout = async () => {
    localStorage.clear();
    dispatch(onLogoutCalendar());
    dispatch(onLogout({ errorMessage: null }));
  };

  const checkAuthToken = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      localStorage.clear();
      dispatch(onLogout({ errorMessage: null }));
      return;
    }

    try {
      const { data } = await calendarApi.get("/auth/renew");
      localStorage.setItem("token", data.token);
      localStorage.setItem("token-init-date", new Date().getTime());

      dispatch(onLogin({ user: data.user }));
      // eslint-disable-next-line no-unused-vars
    } catch (error) {
      localStorage.clear();
      dispatch(onLogout({ errorMessage: null }));
    }
  };

  return {
    status,
    user,
    errorMessage,

    checkAuthToken,
    startLogin,
    startLogout,
    startRegister,
  };
};
