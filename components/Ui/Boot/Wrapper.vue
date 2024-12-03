<script lang="ts" setup>
const isBiosLoaded = ref(false);
const isPageLoaded = ref(false);
</script>

<template>
    <div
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
