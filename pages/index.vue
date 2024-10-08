<template>
    <div class="desktop__page">
        <div class="background-img">
            <img src="/img/wallpaper-login.jpg" alt="" />
        </div>

        <UiOsDesktop />

        <template v-for="activeModal in modalStore.modalsState.values()">
            <UiOsModal
                :modelValue="activeModal"
                :class="{
                    visible: modalStore.modalsState.get(activeModal.meta.type)
                        ?.isOpened,
                }"
                @close="modalStore.toggleModal(activeModal.meta.type)"
            >
                <component
                    :is="useResolveComponent(activeModal.meta.type)"
                    :modal-type="activeModal.meta.type"
                />
            </UiOsModal>
        </template>

        <UiOsBottomBar />
    </div>
</template>

<script lang="ts" setup>
import { useResolveComponent } from "~/composables/utils/useResolveComponent";
import { useModalStore } from "~/store/modalStore";

const modalStore = useModalStore();
</script>
