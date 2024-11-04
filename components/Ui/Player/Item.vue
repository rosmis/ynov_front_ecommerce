<template>
    <div class="artist-item" @click.stop="modalStore.toggleModal(artist.name)">
        <div>
            <p>{{ artist.name }}</p>
        </div>
        <picture>
            <img :src="artist.avatar" :alt="artist.altText" />
        </picture>
    </div>
</template>

<script lang="ts" setup>
import { useModalStore } from "~/store/modalStore";
import type { DeskType } from "~/types/deskTypes";

const modalStore = useModalStore();

export interface Artist {
    name: DeskType;
    avatar: string;
    altText: string;
}

defineProps<{
    artist: Artist;
}>();
</script>
