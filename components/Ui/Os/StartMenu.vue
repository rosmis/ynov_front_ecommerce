<template>
    <div class="os-start-menu">
        <div class="profil" v-if="user">{{ user.name }}</div>
        <div
            class="nav"
            @mouseleave="
                isComputerTabHovered = false;
                isProgramsTabHovered = false;
            "
        >
            <div class="navigation">
                <div class="items">
                    <div
                        class="item"
                        @mouseenter="
                            isComputerTabHovered = true;
                            isProgramsTabHovered = false;
                        "
                    >
                        <div>
                            <img src="/img/computeur-img.webp" alt="" />
                            <span class="label">computer</span>
                        </div>
                        <div class="arrow"></div>
                    </div>
                    <div
                        class="item"
                        @mouseenter="
                            isProgramsTabHovered = true;
                            isComputerTabHovered = false;
                        "
                    >
                        <div>
                            <img src="/img/programs-img.webp" alt="" />
                            <span class="label">programs</span>
                        </div>
                        <div class="arrow"></div>
                    </div>
                </div>
                <div class="actions">
                    <button class="button-secondary" @click="reloadPage">
                        <figure>
                            <picture>
                                <img src="/img/icon-reload.svg" />
                            </picture>
                        </figure>
                    </button>
                    <button class="button-secondary" @click="logoutUser">
                        <figure>
                            <picture>
                                <img src="/img/icon-shutdown.svg" />
                            </picture>
                        </figure>
                    </button>
                </div>
            </div>

            <div class="navigation_render">
                <div
                    v-if="isProgramsTabHovered"
                    class="programs"
                    @mouseleave="isProgramsTabHovered = false"
                >
                    <template
                        v-for="(icon, index) in deskIcons.filter(
                            (icon) => icon.isShortcut
                        )"
                        :key="`icon-${index}`"
                    >
                        <UiOsIconTab :icon="icon" />
                    </template>
                </div>
                <div
                    v-if="isComputerTabHovered"
                    class="computer"
                    @mouseleave="isComputerTabHovered = false"
                >
                    <template
                        v-for="(icon, index) in deskIcons.filter(
                            (icon) => !icon.isShortcut
                        )"
                        :key="`icon-${index}`"
                    >
                        <UiOsIconTab :icon="icon" />
                    </template>
                </div>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { useNotification } from "~/composables/utils/useNotification";
import { useModalStore } from "~/store/modalStore";
import { deskIcons, type User } from "~/types/deskTypes";
import { NotificationType } from "~/types/notificationType";

const reloadPage = () => {
    window.location.reload();
};

const { logout } = useSanctumAuth();
const modalStore = useModalStore();
const router = useRouter();

const user = useSanctumUser<User>();
const isComputerTabHovered = ref<boolean>(false);
const isProgramsTabHovered = ref<boolean>(false);

const logoutUser = async () => {
    try {
        await logout();
        useNotification({
            message: "User successfully logged out",
            type: NotificationType.Success,
        });
        modalStore.$reset();
        router.push({ name: "login" });
    } catch (error) {
        useNotification({
            message: "An error occurred while logging out",
            type: NotificationType.Error,
        });
    }
};
</script>
