import { DeskType, deskIcons, type DeskIcon } from "~/types/deskTypes";

export const useDeskStore = defineStore("desk", () => {
    const reactiveDeskIcons = ref<DeskIcon[]>(
        deskIcons.filter((icon) => icon.isShortcut)
    );

    const toggleIconFocus = (id: DeskType): void => {
        reactiveDeskIcons.value = reactiveDeskIcons.value.map((icon) => {
            if (icon.id === id) {
                return { ...icon, isFocused: !icon.isFocused };
            } else {
                return { ...icon, isFocused: false };
            }
        });
    };

    const toggleUnfocus = (): void => {
        reactiveDeskIcons.value = reactiveDeskIcons.value.map((icon) => {
            icon.isFocused = false;
            return icon;
        });
    };

    return {
        reactiveDeskIcons,
        toggleIconFocus,
        toggleUnfocus,
    };
});
