<template>
    <li>
        <button
            ref="icon"
            class="os-icon"
            :class="{ focused: icon.isFocused }"
            @click.stop="toggleIconFocus(icon.id)"
            @dblclick="modalStore.toggleModal(icon.id)"
        >
            <figure>
                <picture>
                    <img :src="icon.src" :alt="icon.alt" />
                </picture>
                <figcaption>{{ icon.label }}</figcaption>
            </figure>
        </button>
    </li>
</template>

<script lang="ts" setup>
import { useDeskStore } from "~/store/deskStore";
import { useModalStore } from "~/store/modalStore";
import type { DeskIcon } from "~/types/deskTypes";

defineProps<{
    icon: DeskIcon;
}>();

const { toggleIconFocus } = useDeskStore();
const modalStore = useModalStore();
</script>
