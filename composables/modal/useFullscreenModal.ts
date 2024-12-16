import { IziBaiz, R } from "izibaiz";
import { useModalStore } from "~/store/modalStore";
import type { DeskType } from "~/types/deskTypes";
import type { ModalBoundingRect } from "~/types/modalTypes";

export const useFullScreenModal = (
    modal: HTMLDivElement,
    isResized: boolean,
    type: DeskType
): void => {
    const izibaiz = new IziBaiz();
    const modalStore = useModalStore();
    const selectedModal = modalStore.modalsState.get(type)!;

    if (!isResized) {
        const updatedBoundingRect: ModalBoundingRect = {
            width: window.innerWidth,
            height: window.innerHeight - 50,
            top: 0,
            left: 0,
            opacity: 1,
        };

        izibaiz.fromTo(modal, selectedModal.boundingRect, {
            ...updatedBoundingRect,
            duration: 0.5,
            ease: R.Ease4([0.6, 0, 0.1, 1]),
            onComplete: () => {
                selectedModal.isFullscreen = !selectedModal.isFullscreen;
                // save lastBoundingRect for maximizing after minimizing back to previous position
                selectedModal.lastBoundingRect = selectedModal.boundingRect;

                // update boundingRect with maximized position
                selectedModal.boundingRect = updatedBoundingRect;
            },
        });
    } else {
        const updatedBoundingRect: ModalBoundingRect =
            selectedModal.lastBoundingRect ?? selectedModal.boundingRect!;

        izibaiz.fromTo(modal, selectedModal.boundingRect, {
            ...updatedBoundingRect,
            duration: 0.5,
            ease: R.Ease4([0.6, 0, 0.1, 1]),
            onComplete: () => {
                selectedModal.isFullscreen = !selectedModal.isFullscreen;

                if (selectedModal.lastBoundingRect) {
                    selectedModal.boundingRect = selectedModal.lastBoundingRect;
                }

                // reset lastBoundingRect
                selectedModal.lastBoundingRect = undefined;
            },
        });
    }
};
