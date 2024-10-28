import { IziBaiz, R } from "izibaiz";
import { useModalStore } from "~/store/modalStore";
import type { DeskType } from "~/types/deskTypes";

export const useOpenModal = (modal: HTMLDivElement, type: DeskType) => {
    const izibaiz = new IziBaiz();
    const modalStore = useModalStore();
    const selectedModal = modalStore.modalsState.get(type)!;

    if (!selectedModal.meta.minimizeLeftPosition) return;

    return izibaiz.fromTo(
        modal,
        {
            width: 0,
            height: 0,
            top: window.innerHeight,
            left: selectedModal.meta.minimizeLeftPosition,
        },
        {
            ...selectedModal.boundingRect,
            duration: 0.5,
            ease: R.Ease4([0.6, 0, 0.1, 1]),
        }
    );
};
