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

        <UiOsIcon
            :icon="
                reactiveDeskIcons.find((icon) => icon.id === DeskType.Terminal)!
            "
        />

        <UiOsModal
            v-if="isTerminalModalOpened"
            :class="{ visible: isTerminalModalOpened }"
            iconUrl="/img/terminal-img-icon.png"
            label="spk_console"
            @close="toggleModal(DeskType.Terminal)"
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

const { reactiveDeskIcons, activeModals } = storeToRefs(useDeskStore());
const { toggleModal } = useDeskStore();

const isTerminalModalOpened = computed(
    () => !!activeModals.value.find((modal) => modal.id === DeskType.Terminal)
);
</script>
