<template>
    <div class="iframe">
        <iframe :src="iframeUrlsDict[modalType]" frameborder="0"></iframe>
    </div>
</template>

<script lang="ts" setup>
import type { DeskType as DeskTypeType } from "~/types/deskTypes";
import { DeskType } from "~/types/deskTypes";

defineProps<{ modalType: DeskTypeType }>();

const iframeUrlsDict: {
    [key in DeskTypeType]: string | undefined;
} = {
    [DeskType.Player]:
        "https://www.youtube.com/embed/jGG0Irbr2wY?si=JYGZfUlYxis8lnp4",
    [DeskType.SpkBrowser]: "https://www.google.com/webhp?igu=1",
    [DeskType.Terminal]: undefined,
};
</script>
