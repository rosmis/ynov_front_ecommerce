<template>
    <div class="iframe">
        <iframe :src="iframeUrlsDict[modal.type]" frameborder="0"></iframe>
    </div>
</template>

<script lang="ts" setup>
import type { AppModalMeta, DeskType as DeskTypeType } from "~/types/deskTypes";
import { DeskType } from "~/types/deskTypes";

defineProps<{ modal: AppModalMeta }>();

const iframeUrlsDict: {
    [key in DeskTypeType]: string | undefined;
} = {
    [DeskType.Player]:
        "https://www.youtube.com/embed/jGG0Irbr2wY?si=JYGZfUlYxis8lnp4",
    [DeskType.SpkBrowser]: "https://www.google.com/webhp?igu=1",
    [DeskType.Irko]: "https://open.spotify.com/embed/artist/1k3wEcN3sMER0wIYqAn6as?utm_source=generator",
    [DeskType.Amne]: "https://open.spotify.com/embed/artist/0YsYu70SjjExKUAsMZ9yAO?utm_source=generator",
    [DeskType.Femtogo]: "https://open.spotify.com/embed/artist/0VphuTgDCzWuJ9Cs3kkqVL?utm_source=generator",
    [DeskType.Snorunt]: "https://open.spotify.com/embed/artist/6eDkjwp2Dp50zcjIgK0mlH?utm_source=generator",
    [DeskType.Terminal]: undefined,
};
</script>