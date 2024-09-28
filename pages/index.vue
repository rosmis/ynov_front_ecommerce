<template>
    <div class="desktop__page">
        <div class="background-img">
            <img src="/img/wallpaper-login.jpg" alt="" />
        </div>

        <UiOsDesktop />

        <template v-if="activeModals.length">
            <template v-for="activeModal in activeModals">
                <UiOsModal
                    :class="{ visible: openModalsState[activeModal.id] }"
                    :modal="activeModal"
                    @close="toggleModal(activeModal.id)"
                >
                    <component
                        :is="resolveComponent(activeModal.id)"
                        :modal-type="activeModal.id"
                    />
                </UiOsModal>
            </template>
        </template>
        <UiOsBottomBar />

        <div
            class="absolute top-0 right-0 size-20 bg-white"
            @click="notificationStore.toggleNotification"
        >
            <span>toggle</span>
        </div>

        <Transition name="notification">
            <UiOsNotification v-if="notificationStore.isOpened" />
        </Transition>
    </div>
</template>

<script lang="ts" setup>
import Terminal from "~/components/Terminal.vue";
import Iframe from "~/components/Ui/App/Iframe.vue";
import Shop from "~/components/Ui/App/Shop.vue";
import { useDeskStore } from "~/store/deskStore";
import { useNotificationStore } from "~/store/notification";
import type { DeskType as DeskTypeType } from "~/types/deskTypes";
import { DeskType } from "~/types/deskTypes";

const { logout } = useSanctumAuth();
const user = useSanctumUser();

const notificationStore = useNotificationStore();
const { toggleModal } = useDeskStore();
const { openModalsState, activeModals } = storeToRefs(useDeskStore());

const resolveComponent = (component: DeskTypeType) => {
    switch (component) {
        case DeskType.Terminal:
            return Terminal;
        case DeskType.Shop:
            return Shop;
        default:
            return Iframe;
    }
};
</script>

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
