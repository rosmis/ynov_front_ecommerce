<template>
    <component :is="componentIs" />
</template>

<script lang="ts" setup>
const { $clientPosthog } = useNuxtApp();
const nuxtApp = useNuxtApp();

onMounted(() => {
    $clientPosthog?.capture("online_user");
});

const deviceComponentName = computed<string>(() => {
    return nuxtApp.$device.isMobile ? "Mobile" : "Desktop";
});

const resolveAsyncComponent = () =>
    defineAsyncComponent(
        () => import(`@/components/index/${deviceComponentName.value}.vue`)
    );

const componentIs = shallowRef(resolveAsyncComponent());
</script>
