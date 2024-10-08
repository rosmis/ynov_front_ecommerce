import type { AppModal } from "./deskTypes";

export interface ModalPosition {
    pos1: number;
    pos2: number;
    pos3: number;
    pos4: number;
}

export interface ModalState {
    position: ModalPosition;
    isMinimized: boolean;
    isFullscreen: boolean;
    zIndex: number;
    isOpened: boolean;
    meta: AppModal;
}
