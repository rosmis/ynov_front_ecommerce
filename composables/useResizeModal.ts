import { IziBaiz, R } from "izibaiz";

export const useResizeModal = (modal: HTMLDivElement, isResized: boolean) => {
    const izibaiz = new IziBaiz();

    console.log("isResized", isResized);

    return !isResized
        ? izibaiz.fromTo(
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
          )
        : izibaiz.fromTo(
              modal,
              {
                  width: window.innerWidth,
                  height: window.innerHeight - 50,
                  top: 0,
                  left: 0,
              },
              {
                  width: window.innerWidth / 2,
                  height: window.innerHeight / 2,
                  top: window.innerHeight / 4,
                  left: window.innerWidth / 4,
                  duration: 0.5,
                  ease: R.Ease4([0.6, 0, 0.1, 1]),
              }
          );
};
