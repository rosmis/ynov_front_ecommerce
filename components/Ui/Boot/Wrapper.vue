<script lang="ts" setup>
import type { User } from "~/types/deskTypes";

const user = useSanctumUser<User>();

const adminEmailUsers = [
    "rosmis123@gmail.com",
    "rosmis1@gmail.com",
    "claussremi@gmail.com",
    "vico.nicod@gmail.com",
];

const isBiosLoaded = ref(false);
const isPageLoaded = ref(false);
</script>

<template>
    <div
        v-if="user && adminEmailUsers.includes(user.email)"
        class="bios"
        :class="{
            hidden: isBiosLoaded && isPageLoaded,
        }"
    >
        <UiBootBiosAnimation
            v-if="!isBiosLoaded"
            @bios-loaded="isBiosLoaded = true"
        />
        <UiBootLoading
            v-else-if="!isPageLoaded && isBiosLoaded"
            @page-loaded="isPageLoaded = true"
        />
    </div>
</template>
