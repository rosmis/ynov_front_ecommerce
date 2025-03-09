<template>
    <component :is="componentIs" />
</template>

<script lang="ts" setup>
const nuxtApp = useNuxtApp();
const deviceComponentName = computed<string>(() => {
    return nuxtApp.$device.isMobile ? "Mobile" : "Desktop";
});

const resolveAsyncComponent = () =>
    defineAsyncComponent(
        () => import(`@/components/index/${deviceComponentName.value}.vue`)
    );

const componentIs = shallowRef(resolveAsyncComponent());
</script>
