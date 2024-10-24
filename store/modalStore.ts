import {
    appModalMapTypes,
    DeskType,
    type AppModalMeta,
} from "~/types/deskTypes";
import type {
    ModalBoundingRect,
    ModalPosition,
    ModalState,
} from "~/types/modalTypes";

const setInitialModalTypeWitdhDict = (
    viewportWidth: number
): Record<DeskType, number> => ({
    [DeskType.Shop]: (viewportWidth * 5) / 6,
    [DeskType.Terminal]: viewportWidth,
    [DeskType.Player]: viewportWidth / 3,
    [DeskType.SpkBrowser]: viewportWidth / 2,
    [DeskType.ProductItem]: viewportWidth / 4,
    [DeskType.Credits]: viewportWidth / 3,
});

const setInitialModalPosition = (): ModalPosition => ({
    pos1: 0,
    pos2: 0,
    pos3: 0,
    pos4: 0,
});

const setInitialModalBoundingRect = (type: DeskType): ModalBoundingRect => {
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    const newWidth = setInitialModalTypeWitdhDict(viewportWidth)[type];
    const newHeight = viewportHeight / 2;
    const bottomBarHeight = 50;

    // Generate random top and left values within the viewport boundaries
    const top = Math.random() * (viewportHeight - newHeight - bottomBarHeight);
    const left = Math.random() * (viewportWidth - newWidth);

    return {
        top,
        left,
        width: newWidth,
        height: newHeight,
    };
};

export const useModalStore = defineStore("modal", () => {
    const modalsState = ref<Map<DeskType, ModalState>>(new Map());

    /**
     * Toggles modal visibility
     *
     * @param type
     * @param modalMeta required for creating product item modal with prefilled data, nullable otherwise
     */
    const toggleModal = (type: DeskType, modalMeta?: AppModalMeta): void => {
        const selectedModalState = modalsState.value.get(type);

        if (selectedModalState) {
            modalsState.value.delete(type);
            return;
        }

        setInitialModalState(type, modalMeta);
    };

    const setInitialModalState = (
        type: DeskType,
        modalMeta?: AppModalMeta
    ): void => {
        modalsState.value.set(type, {
            position: setInitialModalPosition(),
            boundingRect: setInitialModalBoundingRect(type),
            isMinimized: false,
            isFullscreen: false,
            zIndex: (modalsState.value.size + 1) * 10,
            meta: modalMeta ?? appModalMapTypes.get(type)!,
        });
    };

    const setModalZIndex = (type: DeskType): void => {
        const selectedModal = modalsState.value.get(type)!;
        const zIndex = selectedModal.zIndex;

        modalsState.value.forEach((modal) => {
            if (modal.zIndex > zIndex) {
                modal.zIndex -= 10;
            }
        });

        selectedModal.zIndex = modalsState.value.size * 10;
    };

    const setFullScreenValue = (
        type: DeskType,
        isResized: boolean,
        boundingRect: ModalBoundingRect
    ): void => {
        const selectedModalState = modalsState.value.get(type);

        if (!selectedModalState) return;

        selectedModalState.isFullscreen = !selectedModalState.isFullscreen;

        if (!isResized) {
            selectedModalState.boundingRect = boundingRect;
            return;
        }

        selectedModalState.boundingRect = boundingRect;
    };

    return {
        modalsState,
        toggleModal,
        setModalZIndex,
        setFullScreenValue,
    };
});
