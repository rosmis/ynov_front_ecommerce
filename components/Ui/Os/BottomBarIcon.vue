<script lang="ts" setup>
import { useModalStore } from "~/store/modalStore";
import type { ModalState } from "~/types/modalTypes";

const modal = defineModel<ModalState>({
    default: undefined,
});

const modalStore = useModalStore();
const bottomIconRef = ref<HTMLDivElement | null>(null);

onMounted(() => {
    if (!bottomIconRef.value) return;

    const itemBoundingRect = bottomIconRef.value.getBoundingClientRect();

    // set minimize left position to center of bottom icon
    modal.value.meta.minimizeLeftPosition =
        itemBoundingRect.left + bottomIconRef.value.offsetWidth / 2;
});

const handleOpenMinimizeModal = () => {
    if (!modal.value.isMinimized) {
        modalStore.setModalZIndex(modal.value.meta.type);
        return;
    }

    modal.value.isMinimized = false;
};
</script>

<template>
    <div
        class="item"
        ref="bottomIconRef"
        :class="{
            '--active': !modal.isMinimized,
        }"
        @click="handleOpenMinimizeModal()"
    >
        <div>
            <picture>
                <img :src="modal.meta.icon" :alt="modal.meta.label" />
            </picture>
            <p>{{ modal.meta.label }}</p>
        </div>
        <img
            src="/img/caption-close.svg"
            @click.stop="modalStore.handleCloseModal(modal.meta.type)"
        />
    </div>
</template>
