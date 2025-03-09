<template>
    <div class="desktop__page">
        <div class="background-img">
            <!-- <img src="/img/wallpaper-login.jpg" alt="" /> -->
            <UiWebglCanvas />
        </div>

        <UiOsDesktop />

        <TransitionGroup name="modal_transition">
            <UiOsModal
                v-for="(activeModal, index) in modalStore.modalsState.entries()"
                :modelValue="activeModal[1]"
                :type="activeModal[0]"
                :key="`modal-${index}`"
            >
                <component
                    :is="useResolveComponent(activeModal[0])"
                    :modal="activeModal[1].meta"
                />
            </UiOsModal>
        </TransitionGroup>

        <UiOsBottomBar />
    </div>
</template>

<script lang="ts" setup>
import { useResolveComponent } from "~/composables/utils/useResolveComponent";
import { useModalStore } from "~/store/modalStore";

const modalStore = useModalStore();
</script>

<style scoped>
.modal_transition-enter-active,
.modal_transition-leave-active {
    transition: all 0.4s cubic-bezier(0.19, 1, 0.22, 1);
}
.modal_transition-enter-from,
.modal_transition-leave-to {
    opacity: 0;
    transform: scale(0.3);
}
</style>
