import type { AppModalMeta } from "./deskTypes";

export interface ModalPosition {
    pos1: number;
    pos2: number;
    pos3: number;
    pos4: number;
}

export interface ModalBoundingRect {
    top: number;
    left: number;
    width: number;
    height: number;
    opacity: number;
}

export interface ModalState {
    position: ModalPosition;
    boundingRect?: ModalBoundingRect;
    lastBoundingRect?: ModalBoundingRect; // used for maximizing after minimizing back to previous position
    isMinimized: boolean;
    isFullscreen: boolean;
    zIndex: number;
    meta: AppModalMeta;
}
