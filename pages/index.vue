<template>
    <div class="desktop__page">
        <div class="background-img">
            <img src="/img/wallpaper-login.jpg" alt="" />
        </div>
        <!-- <p>Authenticated</p>
        <pre v-if="user">
            {{ user }}
        </pre>
        <button
            @click="logout"
            class="button-primary"
            type="button"
        >
            Log out
        </button> -->

        <div class="icon__w">
            <UiOsIcon
                imgUrl="/img/terminal-img.png"
                imgAlt="Terminal Icon"
                label="spk_console"
                data-modal="term"
                @click="openModal"
            />
        </div>

        <UiOsModal :class="{ visible: isModalVisible }">
            <Terminal />
        </UiOsModal>
        <UiOsBottomBar />
    </div>
</template>

<script lang="ts" setup>
const { logout } = useSanctumAuth();
const user = useSanctumUser();

const isModalVisible = ref(false);

function openModal() {
    if (!isModalVisible.value) {
        return (isModalVisible.value = true);
    }

    isModalVisible.value = false;
}
</script>
