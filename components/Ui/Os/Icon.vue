<template>
    <div class="os-icon">
        <img :src="ImgUrl" :alt="ImgAlt">
        <span>{{ label }}</span>
    </div>
</template>

<script lang="ts" setup>

defineProps({
    ImgUrl: String,
    ImgAlt: String,
    label: String,
});
</script>