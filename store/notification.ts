import { NotificationType, type Notification } from "~/types/notificationType";

export const useNotificationStore = defineStore("notification", () => {
    const isOpened = ref<boolean>(false);
    const selectedNotification = ref<Notification>({
        type: NotificationType.Success,
        message: "This is a success message",
        title: "Success",
    });

    const toggleNotification = () => {
        isOpened.value = !isOpened.value;

        setTimeout(() => {
            isOpened.value = !isOpened.value;
        }, 5000);
    };

    // const setNotification = (item: NotificationType) => {};

    return {
        isOpened,
        selectedNotification,
        toggleNotification,
    };
});
