import { IziBaiz, R } from "izibaiz";

export const useResizeModal = (modal: HTMLDivElement, isResized: boolean) => {
    const izibaiz = new IziBaiz();

    return izibaiz.fromTo(
        modal,
        {
            width: modal.getBoundingClientRect().width,
            height: modal.getBoundingClientRect().height,
            top: modal.getBoundingClientRect().top,
            left: modal.getBoundingClientRect().left,
        },
        {
            width: window.innerWidth,
            height: window.innerHeight - 50,
            top: 0,
            left: 0,
            duration: 0.5,
            ease: R.Ease4([0.6, 0, 0.1, 1]),
        }
    );
};
