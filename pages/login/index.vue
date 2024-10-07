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

        <template
            v-for="(activeModal, index) in modalStore.modalsState.values()"
        >
            <UiOsModal
                :modelValue="activeModal"
                :class="{
                    visible: modalStore.modalsState.get(activeModal.meta.type)
                        ?.isOpened,
                }"
                :index="index"
                @close="modalStore.toggleModal(DeskType.Terminal)"
            >
                <Terminal :modalType="DeskType.Terminal" />
            </UiOsModal>
        </template>
    </div>
</template>

<script lang="ts" setup>
import { useDeskStore } from "~/store/deskStore";
import { useModalStore } from "~/store/modalStore";
import { DeskType, type AppModal } from "~/types/deskTypes";

const { login, logout } = useSanctumAuth();
const user = useSanctumUser();

const credentials = ref({
    email: "rosmis1@gmail.com",
    password: "password",
});

const deskStore = useDeskStore();
const modalStore = useModalStore();
</script>
