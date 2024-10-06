import { IziBaiz, R } from "izibaiz";

export const useOpenModal = (modal: HTMLDivElement) => {
    return new IziBaiz().fromTo(
        modal,
        {
            width: 100,
            height: 50,
            top: window.innerHeight - 50,
            left: 0,
        },
        {
            width: window.innerWidth / 2,
            height: window.innerHeight / 2,
            top: window.innerHeight / 4,
            left: window.innerWidth / 4,
            duration: 0.5,
            ease: R.Ease4([0.6, 0, 0.1, 1]),
            onComplete: () => {},
        }
    );
};
