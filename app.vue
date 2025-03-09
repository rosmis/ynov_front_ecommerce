<template>
    <NuxtLayout :name="$device.isMobile ? 'mobile' : 'default'">
        <NuxtPage />
    </NuxtLayout>
</template>
