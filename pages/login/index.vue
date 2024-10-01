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
            v-if="!!activeTerminalModal"
            :class="{ visible: !!activeTerminalModal }"
            :modal="activeTerminalModal"
            @close="toggleModal(DeskType.Terminal)"
        >
            <Terminal :modalType="DeskType.Terminal" />
        </UiOsModal>
    </div>
</template>

<script lang="ts" setup>
import { useDeskStore } from "~/store/deskStore";
import { DeskType, type AppModal } from "~/types/deskTypes";

const { login, logout } = useSanctumAuth();
const user = useSanctumUser();

const credentials = ref({
    email: "rosmis1@gmail.com",
    password: "password",
});

const { reactiveDeskIcons, activeModals } = storeToRefs(useDeskStore());
const { toggleModal } = useDeskStore();

const activeTerminalModal = computed(() =>
    activeModals.value.find((modal) => modal.id === DeskType.Terminal)
);
</script>
