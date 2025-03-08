<script lang="ts" setup>
const { currentRoute } = useRouter();
</script>

<template>
    <p>{{ currentRoute.params }}</p>
</template>
