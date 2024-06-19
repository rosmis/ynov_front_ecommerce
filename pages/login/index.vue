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
        <UiOsDesktop>
            <UiOsIcon
                imgUrl="/img/terminal-img.png"
                imgAlt="Terminal Icon"
                label="spk_console"
                data-modal="term"
                @dblclick="toggleModal('terminal')"
            />
        </UiOsDesktop>
        

        <UiOsModal 
            :class="{ visible: modalsVisible.terminal }" 
            @close="toggleModal('terminal')"  
            iconUrl="/img/terminal-img-icon.png",
            label="spk_console">
            <Terminal />
        </UiOsModal>
    </div>
</template>

<script lang="ts" setup>
const { login, logout } = useSanctumAuth();
const user = useSanctumUser();

const credentials = ref({
    email: "test@example.com",
    password: "password",
});

const modalsVisible = ref({
    terminal: false,
});

function toggleModal(modalId: string) {
    // Changez la visibilité de la modal spécifique
    modalsVisible.value[modalId] = !modalsVisible.value[modalId];
}
</script>
