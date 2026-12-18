import { useEffect, useMemo, useState } from "react";
import Modal from "react-modal";
import DatePicker, { registerLocale } from "react-datepicker";
import Swal from "sweetalert2";
import { addHours, differenceInSeconds } from "date-fns";
import { es } from "date-fns/locale/es";

import { useCalendarStore, useUiStore } from "../../hooks";
import { getEnvVariables } from "../../helpers";
import "react-datepicker/dist/react-datepicker.css";
import "sweetalert2/dist/sweetalert2.css";

registerLocale("es", es);

const customStyles = {
  content: {
    top: "50%",
    left: "50%",
    right: "auto",
    bottom: "auto",
    marginRight: "-50%",
    transform: "translate(-50%, -50%)",
  },
};

if (getEnvVariables().VITE_MODE !== "test") {
  Modal.setAppElement("#root");
}

export const CalendarModal = () => {
  const [formValues, setFormValues] = useState({
    title: "",
    notes: "",
    start: new Date(),
    end: addHours(new Date(), 2),
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const { isOpenDateModal, onCloseModal } = useUiStore();
  const { activeEvent, startSavingEvent } = useCalendarStore();

  useEffect(() => {
    if (activeEvent !== null) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormValues({ ...activeEvent });
    }
  }, [activeEvent]);

  const titleClass = useMemo(() => {
    if (!formSubmitted) return "";

    return formValues.title.trim().length <= 0 ? "is-invalid" : "";
  }, [formSubmitted, formValues.title]);

  const onInputChange = ({ target }) => {
    const { name, value } = target;
    setFormValues({
      ...formValues,
      [name]: value,
    });
  };

  const onDateChange = (event, changing) => {
    setFormValues({
      ...formValues,
      [changing]: event,
    });
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setFormSubmitted(true);

    const difference = differenceInSeconds(formValues.end, formValues.start);
    if (isNaN(difference) || difference <= 0) {
      Swal.fire(
        "Fechas invalidas",
        "La fecha y hora de fin debe ser mayor a la fecha y hora de inicio",
        "error",
      );
      return;
    }

    if (formValues.title.trim().length <= 0) {
      console.error("El titulo es obligatorio");
      return;
    }

    setFormSubmitted(false);
    await startSavingEvent(formValues);
    onCloseModal();
  };

  return (
    <Modal
      isOpen={isOpenDateModal}
      onRequestClose={onCloseModal}
      className="modal"
      overlayClassName="modal-fondo"
      style={customStyles}
      closeTimeoutMS={200}
    >
      <h1> Nuevo evento </h1>
      <hr />
      <form className="container" onSubmit={onSubmit}>
        <div className="form-group mb-2 d-flex flex-column">
          <label>Fecha y hora inicio</label>
          <DatePicker
            className="form-control"
            selected={formValues.start}
            onChange={(event) => onDateChange(event, "start")}
            dateFormat="Pp"
            locale="es"
            showTimeSelect
            timeCaption="Hora"
          />
        </div>

        <div className="form-group mb-2 d-flex flex-column">
          <label>Fecha y hora fin</label>
          <DatePicker
            className="form-control"
            minDate={formValues.start}
            selected={formValues.end}
            onChange={(event) => onDateChange(event, "end")}
            dateFormat="Pp"
            locale="es"
            showTimeSelect
            timeCaption="Hora"
          />
        </div>

        <hr />
        <div className="form-group mb-2">
          <label>Titulo y notas</label>
          <input
            type="text"
            className={`form-control ${titleClass}`}
            placeholder="Título del evento"
            name="title"
            value={formValues.title}
            onChange={onInputChange}
            autoComplete="off"
          />
          <small id="emailHelp" className="form-text text-muted">
            Una descripción corta
          </small>
        </div>

        <div className="form-group mb-2">
          <textarea
            type="text"
            className="form-control"
            placeholder="Notas"
            rows="5"
            name="notes"
            value={formValues.notes}
            onChange={onInputChange}
          ></textarea>
          <small id="emailHelp" className="form-text text-muted">
            Información adicional
          </small>
        </div>

        <button type="submit" className="btn btn-outline-primary btn-block">
          <i className="far fa-save"></i>
          <span> Guardar</span>
        </button>
      </form>
    </Modal>
  );
};
