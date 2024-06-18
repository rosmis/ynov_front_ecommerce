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

    const toggleIconFocus = (id: DeskType): void => {
        console.log("toggleIconFocus", id);
        reactiveDeskIcons.value = reactiveDeskIcons.value.map((icon) => {
            if (icon.id === id) {
                console.log('value', !icon.isFocused)
                return { ...icon, isFocused: !icon.isFocused };
            } else {
                return { ...icon, isFocused: false };
            }
        });

        console.log(reactiveDeskIcons.value);
    };

    const toggleUnfocus = (): void => {
        reactiveDeskIcons.value = reactiveDeskIcons.value.map((icon) => {
            icon.isFocused = false;
            return icon;
        });
    };

    return {
        reactiveDeskIcons,
        openModalsState,
        toggleModal,
        toggleIconFocus,
        toggleUnfocus,
        activeModals,
    };
});
