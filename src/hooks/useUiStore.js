import { useDispatch, useSelector } from "react-redux";
import { onCloseDateModal, onOpenDateModal } from "../store";

export const useUiStore = () => {
  const { isOpenDateModal } = useSelector((state) => state.ui);
  const dispatch = useDispatch();

  const onOpenModal = () => {
    dispatch(onOpenDateModal());
  };

  const onCloseModal = () => {
    dispatch(onCloseDateModal());
  };

  return {
    isOpenDateModal,
    onOpenModal,
    onCloseModal,
  };
};
