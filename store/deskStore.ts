import {
    DeskType,
    appModals,
    deskIcons,
    type AppModal,
    type DeskIcon,
} from "~/types/deskTypes";

export const useDeskStore = defineStore("desk", () => {
    const reactiveDeskIcons = ref<DeskIcon[]>(deskIcons);
    const openModalsState = ref<{
        [key in DeskType]?: boolean;
    }>({});

    const activeModals = computed<AppModal[]>(() => {
        return appModals.filter((modal) => openModalsState.value[modal.id]);
    });

    const toggleModal = (id: DeskType): void => {
        openModalsState.value[id] = !openModalsState.value[id];
    };

    return {
        reactiveDeskIcons,
        openModalsState,
        toggleModal,
        activeModals,
    };
});
