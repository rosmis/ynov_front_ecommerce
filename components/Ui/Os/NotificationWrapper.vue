<script lang="ts" setup>
import { useNotificationStore } from "~/store/notification";

const notificationStore = useNotificationStore();
</script>

<template>
    <Transition name="notification">
        <Teleport to="body">
            <UiOsNotification v-if="notificationStore.isOpened" />
        </Teleport>
    </Transition>
</template>

<style scoped>
.notification-enter-active,
.notification-leave-active {
    transition: all 0.3s;
}
.notification-enter-from,
.notification-leave-to {
    transform: translateX(100%);
}
.notification-enter-to,
.notification-leave-from {
    transform: translateX(0);
}
</style>
