import { useNotificationStore } from "~/store/notification";
import { type Notification } from "~/types/notificationType";

export const useNotification = (notification: Notification): void => {
    const notificationStore = useNotificationStore();

    notificationStore.selectedNotification = notification;

    notificationStore.toggleNotification();
};
