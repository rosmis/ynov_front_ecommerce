import { appModalsMap, type DeskType } from "~/types/deskTypes";
import type { ModalPosition, ModalState } from "~/types/modalTypes";

const setInitialModalPosition = (): ModalPosition => ({
    pos1: 0,
    pos2: 0,
    pos3: 0,
    pos4: 0,
});

export const useModalStore = defineStore("modal", () => {
    const modalsState = ref<Map<DeskType, ModalState>>(new Map());

    const toggleModal = (type: DeskType): void => {
        if (!modalsState.value.has(type)) setInitialModalState(type);

        const modalState = modalsState.value.get(type)!;
        modalsState.value.set(type, {
            ...modalState,
            isOpened: !modalState.isOpened,
        });
    };

    const setInitialModalState = (type: DeskType): void => {
        modalsState.value.set(type, {
            position: setInitialModalPosition(),
            isMinimized: false,
            isFullscreen: false,
            zIndex: (modalsState.value.size + 1) * 10,
            isOpened: false,
            meta: appModalsMap.get(type)!,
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

    return {
        modalsState,
        toggleModal,
        setModalZIndex,
    };
});
