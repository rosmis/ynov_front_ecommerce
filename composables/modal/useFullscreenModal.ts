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
        izibaiz.fromTo(modal, selectedModal.boundingRect, {
            width: window.innerWidth,
            height: window.innerHeight - 50,
            top: 0,
            left: 0,

            duration: 0.5,
            ease: R.Ease4([0.6, 0, 0.1, 1]),
            onComplete: () =>
                (selectedModal.isFullscreen = !selectedModal.isFullscreen),
        });
    } else {
        izibaiz.fromTo(
            modal,
            {
                width: window.innerWidth,
                height: window.innerHeight - 50,
                top: 0,
                left: 0,
            },
            {
                ...selectedModal.boundingRect,
                duration: 0.5,
                ease: R.Ease4([0.6, 0, 0.1, 1]),
                onComplete: () =>
                    (selectedModal.isFullscreen = !selectedModal.isFullscreen),
            }
        );
    }
};
