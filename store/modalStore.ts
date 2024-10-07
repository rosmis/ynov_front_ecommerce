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

    // const activeModals = computed<AppModal[]>(() => {
    //     return appModals.filter(
    //         (modal) => modalsState.value.get(modal.id)?.isOpened ?? false
    //     );
    // });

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
            zIndex: 0,
            isOpened: false,
            meta: appModalsMap.get(type)!,
        });
    };

    return {
        modalsState,
        toggleModal,
    };
});
