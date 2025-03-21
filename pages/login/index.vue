<template>
    <div class="login__page">
        <div class="form-wrapper">
            <form class="form">
                <UiFormsInput
                    v-model="credentials.email"
                    label="email"
                    placeholder="email"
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

                <UiOsTimer
                    v-if="isBeforeMarch21"
                    :releaseDate="new Date('2025-03-21T23:59:59')"
                    id="desktop-timer"
                    @timer:finished="isBeforeMarch21 = false"
                />
            </form>
        </div>

        <PostHogFeatureFlag name="pre-release">
            <UiOsIcon v-model="terminalIcon" id="terminal_login_icon" />
        </PostHogFeatureFlag>

        <TransitionGroup name="modal_transition">
            <UiOsModal
                v-for="(activeModal, index) in modalStore.modalsState.entries()"
                :modelValue="activeModal[1]"
                :type="activeModal[0]"
                :key="`modal-${index}`"
            >
                <UiAppTerminal />
            </UiOsModal>
        </TransitionGroup>
    </div>
</template>

<script lang="ts" setup>
import { useNotification } from "~/composables/utils/useNotification";
import { useDeskStore } from "~/store/deskStore";
import { useModalStore } from "~/store/modalStore";
import { useTerminalStore } from "~/store/terminalStore";
import { DeskType, type DeskIcon, type User } from "~/types/deskTypes";
import { NotificationType } from "~/types/notificationType";
import {
    TerminalCommands,
    userLoginOtpErrorsDict,
    UserLoginState,
} from "~/types/terminalTypes";

const { login } = useSanctumAuth();
const router = useRouter();
const user = useSanctumUser<User>();
const terminalStore = useTerminalStore();
const deskStore = useDeskStore();
const modalStore = useModalStore();
const { $clientPosthog } = useNuxtApp();

onMounted(() => {
    $clientPosthog?.capture("online_user");
});

const credentials = ref({
    email: "",
    password: "",
});

const isBeforeMarch21 = ref(
    new Date() < new Date(new Date().getFullYear(), 2, 21, 23, 59, 59)
);

const terminalIcon: DeskIcon = deskStore.reactiveDeskIcons.find(
    (icon) => icon.id === DeskType.Terminal
)!;

const signUser = async (): Promise<void> => {
    try {
        await login(credentials.value);

        useNotification({
            message: `Welcome back ${user.value?.name}`,
            type: NotificationType.Success,
        });

        router.push({ name: "index" });
    } catch (error: any) {
        if (
            Object.values(userLoginOtpErrorsDict).includes(
                error.response._data.message
            )
        ) {
            console.log("OTP error");
            toggleTerminalModal(error.response._data.message);
        }

        useNotification({
            message: error.response._data.message,
            type: NotificationType.Error,
        });
    }
};

const toggleTerminalModal = (error: string) => {
    modalStore.toggleModal(DeskType.Terminal);

    setTimeout(() => {
        terminalStore.selectedCommand = TerminalCommands.Login;
        terminalStore.userLoginState = UserLoginState.OtpConfirmation;
        terminalStore.userLoginCredentials.email = credentials.value.email;

        terminalStore.readLine(error);
    }, 300);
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
</style>
