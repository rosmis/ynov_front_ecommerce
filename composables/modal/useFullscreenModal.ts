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

    if (!isResized) {
        const newBoundingRect: ModalBoundingRect = {
            width: window.innerWidth,
            height: window.innerHeight - 50,
            top: 0,
            left: 0,
        };

        izibaiz.fromTo(
            modal,
            {
                width: modal.getBoundingClientRect().width,
                height: modal.getBoundingClientRect().height,
                top: modal.getBoundingClientRect().top,
                left: modal.getBoundingClientRect().left,
            },
            {
                ...newBoundingRect,
                duration: 0.5,
                ease: R.Ease4([0.6, 0, 0.1, 1]),
                onComplete: () => {
                    modalStore.setFullScreenValue(type, isResized, newBoundingRect);
                },
            }
        );
    } else {
        const newBoundingRect: ModalBoundingRect = {
            width: window.innerWidth / 2,
            height: window.innerHeight / 2,
            top: window.innerHeight / 4,
            left: window.innerWidth / 4,
        };

        izibaiz.fromTo(
            modal,
            {
                width: window.innerWidth,
                height: window.innerHeight - 50,
                top: 0,
                left: 0,
            },
            {
                ...newBoundingRect,
                duration: 0.5,
                ease: R.Ease4([0.6, 0, 0.1, 1]),
                onComplete: () => {
                    modalStore.setFullScreenValue(type, isResized, newBoundingRect);
                },
            }
        );
    }
};
