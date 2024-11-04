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
        avatar: "/img/utility_pp_femtogo.png",
        altText: "femtogo avatar",
    },
    {
        name: DeskType.Irko,
        avatar: "/img/utility_pp_irko.png",
        altText: "irko avatar",
    },
    {
        name: DeskType.Amne,
        avatar: "/img/utility_pp_amne.png",
        altText: "amne avatar",
    },
    {
        name: DeskType.Snorunt,
        avatar: "/img/utility_pp_snorunt.png",
        altText: "snorunt avatar",
    },
];
</script>
