import { type Notification } from "~/types/notificationType";

export const useNotificationStore = defineStore("notification", () => {
    const isOpened = ref<boolean>(false);
    const selectedNotification = ref<Notification>();

    const toggleNotification = () => {
        isOpened.value = !isOpened.value;

        setTimeout(() => {
            isOpened.value = !isOpened.value;
        }, 5000);
    };

    return {
        isOpened,
        selectedNotification,
        toggleNotification,
    };
});
