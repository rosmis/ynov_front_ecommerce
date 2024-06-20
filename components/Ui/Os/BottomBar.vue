<template>
    <div class="os-bottom">
        <div class="menu" ref="start">
            <div class="icon">
                <img src="/img/icon-start.png" alt="" />
            </div>
        </div>
        <UiOsStartMenu/>
        <div class="info">
            <div class="location">
                <img src="/img/icon-language.png" alt="" />
                <span>Europe/Paris (CEST)</span>
            </div>
            <UiOsClock />
        </div>
    </div>
</template>

<script lang="ts" setup>
const start = ref<HTMLDivElement | null>(null);

function openmenu() {
    console.log("openmenu");
}
const { logout } = useSanctumAuth();

onMounted(() => {
    if (start.value) {
        start.value.onclick = openmenu;
    }
});
</script>
