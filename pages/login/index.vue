<template>
    <div class="login__page">
        <div class="background-img">
            <img src="/img/wallpaper-login.jpg" alt="" />
        </div>
        <pre v-if="user">
            {{ user }}
        </pre>
        <form class="form">
            <UiFormsInput
                v-model="credentials.email"
                label="email"
                placeholder="login"
                type="email"
                @keydown.enter="login(credentials)"
                @keydown.esc="logout"
            />

            <UiFormsInput
                v-model="credentials.password"
                label="password"
                placeholder="password"
                type="password"
                @keydown.enter="login(credentials)"
                @keydown.esc="logout"
            />
        </form>

        <!-- <UiOsIcon
            :icon="
                reactiveDeskIcons.find((icon) => icon.id === DeskType.Terminal)
            "
        /> -->

        <UiOsModal
            :class="{ visible: true }"
            iconUrl="/img/terminal-img-icon.png"
            label="spk_console"
            @close="openModal"
        >
            <Terminal :modalType="DeskType.Terminal" />
        </UiOsModal>
    </div>
</template>

<script lang="ts" setup>
import { useDeskStore } from "~/store/deskStore";
import { DeskType } from "~/types/deskTypes";

const { login, logout } = useSanctumAuth();
const user = useSanctumUser();

const credentials = ref({
    email: "test@example.com",
    password: "password",
});
const isModalVisible = ref(false);

const { reactiveDeskIcons } = storeToRefs(useDeskStore());

function openModal() {
    if (!isModalVisible.value) {
        return (isModalVisible.value = true);
    }

    isModalVisible.value = false;
}
</script>
