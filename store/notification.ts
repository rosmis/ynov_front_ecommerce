import { NotificationType, type Notification } from "~/types/notificationType";

export const useNotificationStore = defineStore("notification", () => {
    const isOpened = ref<boolean>(false);
    const selectedNotification = ref<Notification>({
        type: NotificationType.Error,
        message: "This is a success message",
    });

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
