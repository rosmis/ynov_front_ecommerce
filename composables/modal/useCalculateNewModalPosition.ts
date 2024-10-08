import type { ModalState } from "~/types/modalTypes";

export const useCalculateNewModalPosition = (
    modal: ModalState,
    modalRef: HTMLDivElement
) => {
    const { pos2, pos1 } = modal.position;

    let newTop = modalRef.offsetTop - pos2;
    let newLeft = modalRef.offsetLeft - pos1;

    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight - 50;

    const modalWidth = modalRef.offsetWidth;
    const modalHeight = modalRef.offsetHeight;

    newTop = Math.max(0, Math.min(newTop, viewportHeight - modalHeight));
    newLeft = Math.max(0, Math.min(newLeft, viewportWidth - modalWidth));

    return { newTop, newLeft };
};
