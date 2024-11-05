import { useNotificationStore } from "~/store/notification";
import type { NotificationType } from "~/types/notificationType";

export const useNotification = (
    message: string,
    type: NotificationType
): void => {
    const notificationStore = useNotificationStore();

    notificationStore.selectedNotification = {
        type,
        message,
    };

    notificationStore.toggleNotification();
};
