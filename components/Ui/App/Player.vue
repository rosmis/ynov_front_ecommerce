<template>
    <div>
        <ul>
            <UiPlayerItem
                v-for="(artist, index) in artists"
                :key="index"
                :artist="artist"
            />
        </ul>

        <img src="/img/spk_logo.svg" alt="spk Logo" />
    </div>
</template>

<script lang="ts" setup>
import { DeskType } from "~/types/deskTypes";
import ArtistItem, { type Artist } from "../Player/Item.vue";

const artists: Artist[] = [
    {
        name: DeskType.Femtogo,
    },
    {
        name: DeskType.Irko,
    },
    {
        name: DeskType.Amne,
    },
    {
        name: DeskType.Stalgamin,
    },
];
</script>
