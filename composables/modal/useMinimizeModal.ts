import { IziBaiz, R } from "izibaiz";

export const useMinimizeModal = (modal: HTMLDivElement) => {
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
            width: 100,
            height: 50,
            top: window.innerHeight - 50,
            left: 0,
            duration: 0.5,
            ease: R.Ease4([0.6, 0, 0.1, 1]),
        }
    );
};
