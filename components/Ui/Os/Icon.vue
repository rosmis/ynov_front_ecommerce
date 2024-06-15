<template>
    <div class="os-icon">
        <img :src="imgUrl" :alt="imgAlt" />
        <span>{{ label }}</span>
    </div>
</template>

<script lang="ts" setup>
defineProps<{
    imgUrl: string;
    imgAlt: string;
    label: string;
}>();
</script>
