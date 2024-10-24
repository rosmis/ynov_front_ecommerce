<script lang="ts" setup>
import { useModalStore } from "~/store/modalStore";
import type { ModalState } from "~/types/modalTypes";

defineProps<{
    modal: ModalState;
}>();

const modalStore = useModalStore();
</script>

<template>
    <div class="item --active">
        <div>
            <picture>
                <img :src="modal.meta.icon" :alt="modal.meta.label" />
            </picture>
            <p>{{ modal.meta.label }}</p>
        </div>
        <img
            src="/img/caption-close.svg"
            @click="modalStore.handleCloseModal(modal.meta.type)"
        />
    </div>
</template>
