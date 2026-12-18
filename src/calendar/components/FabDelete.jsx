import { Trash } from "react-bootstrap-icons";
import { useCalendarStore } from "../../hooks";

export const FabDelete = () => {
  const { startDeletingEvent } = useCalendarStore();

  const handleClick = () => {
    startDeletingEvent();
  };

  return (
    <button
      aria-label="Borrar evento"
      className="btn btn-danger fab-delete"
      onClick={handleClick}
    >
      <Trash />
    </button>
  );
};
