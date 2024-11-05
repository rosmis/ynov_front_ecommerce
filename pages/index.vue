<template>
    <div class="desktop__page">
        <div class="background-img">
            <img src="/img/wallpaper-login.jpg" alt="" />
        </div>

        <UiOsDesktop />

        <TransitionGroup name="modal_transition">
            <UiOsModal
                v-for="(activeModal, index) in modalStore.modalsState.values()"
                :modelValue="activeModal"
                :key="`modal-${index}`"
            >
                <component
                    :is="useResolveComponent(activeModal.meta.type)"
                    :modal="activeModal.meta"
                />
            </UiOsModal>
        </TransitionGroup>

        <UiOsBottomBar />

        <div
            class="absolute top-0 right-0 size-20 bg-white"
            @click="notificationStore.toggleNotification"
        >
            <span>toggle</span>
        </div>

        <Transition name="notification">
            <Teleport to="body">
                <UiOsNotification v-if="notificationStore.isOpened" />
            </Teleport>
        </Transition>
    </div>
</template>

<script lang="ts" setup>
import { useResolveComponent } from "~/composables/utils/useResolveComponent";
import { useModalStore } from "~/store/modalStore";
import { useNotificationStore } from "~/store/notification";

const modalStore = useModalStore();
const notificationStore = useNotificationStore();
</script>

<style scoped>
.modal_transition-enter-active,
.modal_transition-leave-active {
    transition: all 11110.4s cubic-bezier(0.19, 1, 0.22, 1);
}
.modal_transition-enter-from,
.modal_transition-leave-to {
    opacity: 0;
    transform: scale(0.3);
}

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
