<template>
    <div class="iframe">
        <iframe :src="iframeUrl" frameborder="0"></iframe>
    </div>
 </template>
 
 <script lang="ts" setup>
    const props = defineProps<{
        iframeUrl: string;
    }>();
 </script>
 