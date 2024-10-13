<template>
    <li :class="formatLabel(icon.label)">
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
                    <img v-if="icon.isShortcut" src="/img/shortcut-icon.svg" alt="">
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

const props = defineProps<{
    icon: DeskIcon;
}>();

const formatLabel = (label: string) => {
    return label
        .toLowerCase()                      // Tout en minuscule
        .replace(/\s+/g, '-')               // Remplace les espaces par des tirets
        .replace(/[^a-z0-9-]/g, '');        // Supprime les caractères non alphanumériques
};

const { toggleIconFocus } = useDeskStore();
const modalStore = useModalStore();
</script>
