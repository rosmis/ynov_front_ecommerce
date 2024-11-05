import { DeskType, deskIcons, type DeskIcon } from "~/types/deskTypes";

export const useDeskStore = defineStore("desk", () => {
    const reactiveDeskIcons = ref<DeskIcon[]>(
        deskIcons.filter((icon) => icon.isShortcut).map((icon) => ({
            ...icon,
            x: icon.x ?? 0,
            y: icon.y ?? 0,
        }))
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

    const updateIconPosition = (id: DeskType, x: number, y: number): void => {
        reactiveDeskIcons.value = reactiveDeskIcons.value.map((icon) => {
            if (icon.id === id) {
                return { ...icon, x, y };
            }
            return icon;
        });
    };

    return {
        reactiveDeskIcons,
        toggleIconFocus,
        toggleUnfocus,
        updateIconPosition,
    };
});