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
                deskStore.reactiveDeskIcons.find((icon) => icon.id === DeskType.Terminal)!
            "
        />

        <TransitionGroup name="modal_transition">
            <UiOsModal
                v-for="(activeModal, index) in modalStore.modalsState.values()"
                :modelValue="activeModal"
                :key="`modal-${index}`"
            >
                <UiAppTerminal :modalType="DeskType.Terminal" />
            </UiOsModal>
        </TransitionGroup>
    </div>
</template>

<script lang="ts" setup>
import { useDeskStore } from "~/store/deskStore";
import { useModalStore } from "~/store/modalStore";
import { DeskType } from "~/types/deskTypes";

const { login, logout } = useSanctumAuth();
const user = useSanctumUser();

const credentials = ref({
    email: "rosmis1@gmail.com",
    password: "password",
});

const deskStore = useDeskStore();
const modalStore = useModalStore();
</script>

<style scoped>
.modal_transition-enter-active,
.modal_transition-leave-active {
    transition: all 0.4s cubic-bezier(0.19, 1, 0.22, 1);
}
.modal_transition-enter-from,
.modal_transition-leave-to {
    opacity: 0;
    transform: scale(0.3);
}

.notification-enter-active,
.notification-leave-active {
    transition: all 0.3s;
}
.notification-enter-from,
.notification-leave-to {
    transform: translateX(100%);
}
.notification-enter-to,
.notification-leave-from {
    transform: translateX(0);
}
</style>
