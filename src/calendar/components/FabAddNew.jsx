import { Plus } from "react-bootstrap-icons";
import { useCalendarStore, useUiStore } from "../../hooks";
import { addHours } from "date-fns";

export const FabAddNew = () => {
  const { onOpenModal } = useUiStore();
  const { setActiveEvent } = useCalendarStore();

  const handleClick = () => {
    setActiveEvent({
      title: "",
      notes: "",
      start: new Date(),
      end: addHours(new Date(), 2),
    });
    onOpenModal();
  };

  return (
    <button
      aria-label="btn-add-new"
      className="btn btn-primary fab"
      onClick={handleClick}
    >
      <Plus />
    </button>
  );
};
