import type { NotificationType } from "~/types/notificationType";

export const useNotificationStore = defineStore("notification", () => {
    const isOpened = ref<boolean>(false);

    const toggleNotification = () => {
        isOpened.value = !isOpened.value;

        setTimeout(() => {
            isOpened.value = !isOpened.value;
        }, 5000);
    }

    const setNotification = (item: NotificationType) => {
        
    }

    return {
        isOpened,
        toggleNotification,
    };
});
