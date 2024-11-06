<template>
    <div class="login__page">
        <div class="background-img">
            <img src="/img/wallpaper-login.jpg" alt="" />
        </div>
        <form class="form">
            <UiFormsInput
                v-model="credentials.email"
                label="email"
                placeholder="login"
                type="email"
                @keydown.enter="signUser"
            />

            <UiFormsInput
                v-model="credentials.password"
                label="password"
                placeholder="password"
                type="password"
                @keydown.enter="signUser"
            />
        </form>

        <UiOsIcon v-model="terminalIcon" />

        <TransitionGroup name="modal_transition">
            <UiOsModal
                v-for="(activeModal, index) in modalStore.modalsState.values()"
                :modelValue="activeModal"
                :key="`modal-${index}`"
            >
                <UiAppTerminal />
            </UiOsModal>
        </TransitionGroup>
    </div>
</template>

<script lang="ts" setup>
import { useDeskStore } from "~/store/deskStore";
import { useModalStore } from "~/store/modalStore";
import { useTerminalStore } from "~/store/terminalStore";
import { DeskType, type DeskIcon } from "~/types/deskTypes";
import {
    TerminalCommands,
    userLoginOtpErrorsDict,
    UserLoginState,
} from "~/types/terminalTypes";

const { login } = useSanctumAuth();
const terminalStore = useTerminalStore();
const deskStore = useDeskStore();
const modalStore = useModalStore();

const credentials = ref({
    email: "",
    password: "",
});

const terminalIcon: DeskIcon = deskStore.reactiveDeskIcons.find(
    (icon) => icon.id === DeskType.Terminal
)!;

const signUser = async (): Promise<void> => {
    try {
        await login(credentials.value);
    } catch (error: any) {
        if (
            Object.values(userLoginOtpErrorsDict).includes(
                error.response._data.message
            )
        ) {
            modalStore.toggleModal(DeskType.Terminal);

            setTimeout(() => {
                terminalStore.selectedCommand = TerminalCommands.Login;
                terminalStore.userLoginState = UserLoginState.OtpConfirmation;
                terminalStore.userLoginCredentials.email =
                    credentials.value.email;

                terminalStore.readLine(error.response._data.message);
            }, 300);
        }

        // TODO notify user with future notification component once implemented
    }
};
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
