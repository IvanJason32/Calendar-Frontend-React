import { BoxArrowLeft, Calendar } from "react-bootstrap-icons";
import { useAuthStore } from "../../hooks/useAuthStore";

export const Navbar = () => {
  const { user, startLogout } = useAuthStore();

  return (
    <div className="navbar navbar-dark bg-dark mb-4 px-4">
      <span className="navbar-brand d-flex align-items-center gap-2">
        <Calendar />
        {user.name}
      </span>
      <button
        aria-label="btn-logout"
        className="btn btn-outline-danger d-flex align-items-center gap-2"
        onClick={startLogout}
      >
        <BoxArrowLeft />
        Salir
      </button>
    </div>
  );
};
