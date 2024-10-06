export interface ModalRect {
    width: number;
    height: number;
}

export interface ModalPosition {
    pos1: number;
    pos2: number;
    pos3: number;
    pos4: number;
}

export interface ModalState {
    position: ModalPosition;
    rect: ModalRect;
    isMinimized: boolean;
    zIndex: number;
    isOpened: boolean;
}
