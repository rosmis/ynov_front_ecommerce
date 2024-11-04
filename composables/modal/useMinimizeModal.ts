import { IziBaiz, R } from "izibaiz";
import { useModalStore } from "~/store/modalStore";
import type { DeskType } from "~/types/deskTypes";
import type { ModalBoundingRect } from "~/types/modalTypes";

export const useMinimizeModal = (modal: HTMLDivElement, type: DeskType) => {
    const izibaiz = new IziBaiz();
    const modalStore = useModalStore();
    const selectedModal = modalStore.modalsState.get(type)!;

    if (!selectedModal.meta.minimizeLeftPosition) return;

    const updatedBoundingRect: ModalBoundingRect = {
        width: 0,
        height: 0,
        top: window.innerHeight,
        left: selectedModal.meta.minimizeLeftPosition,
        opacity: 0,
    };

    return izibaiz.fromTo(modal, selectedModal.boundingRect, {
        ...updatedBoundingRect,
        duration: 0.5,
        ease: R.Ease4([0.6, 0, 0.1, 1]),
        onComplete: () => {
            // save lastBoundingRect for maximizing after minimizing back to previous position
            selectedModal.lastBoundingRect = selectedModal.boundingRect;

            // update boundingRect with minimized position
            selectedModal.boundingRect = updatedBoundingRect;
            selectedModal.isMinimized = true;
        },
    });
};
