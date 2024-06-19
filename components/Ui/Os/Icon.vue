<template>
    <li>
        <button
            ref="icon"
            class="os-icon"
            :class="{ focused: icon.isFocused }"
            @click.stop="toggleIconFocus(icon.id)"
            @dblclick="toggleModal(icon.id)"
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
import type { DeskIcon } from "~/types/deskTypes";

defineProps<{
    icon: DeskIcon;
}>();

const { toggleIconFocus, toggleModal } = useDeskStore();
</script>
