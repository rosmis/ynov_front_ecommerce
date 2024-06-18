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
        <UiOsDesktop>
            <UiOsIcon
                imgUrl="/img/terminal-img.png"
                imgAlt="Terminal Icon"
                label="spk_console"
                data-modal="term"
                @dblclick="toggleModal('terminal')"
            />
            <UiOsIcon
                imgUrl="/img/player-img.png"
                imgAlt="Player Icon"
                label="spk_player wip GG"
                data-modal="player"
                @dblclick="toggleModal('player')"
            />
            <UiOsIcon
                imgUrl="/img/browser-img.png"*
                imgAlt="browser Icon"
                label="spk_browser"
                data-modal="browser"
                @dblclick="toggleModal('browser')"
            />
        </UiOsDesktop>
       

        <UiOsModal 
            :class="{ visible: modalsVisible.terminal }" 
            @close="toggleModal('terminal')"  
            iconUrl="/img/terminal-img-icon.png",
            label="spk_console">
            <Terminal />
        </UiOsModal>
        <UiOsModal 
            :class="{ visible: modalsVisible.player }" 
            @close="toggleModal('player')"
            iconUrl="/img/player-img.png",
            label="spk_player wip GG">
            <UiAppIframe
                iframeUrl="https://www.youtube.com/embed/jGG0Irbr2wY?si=JYGZfUlYxis8lnp4"
            />
        </UiOsModal>
        <UiOsModal 
            :class="{ visible: modalsVisible.browser }" 
            @close="toggleModal('browser')"
            iconUrl="/img/browser-img.png",
            label="spk_browser">
            <UiAppIframe
                iframeUrl="https://www.google.com/webhp?igu=1"
            />
        </UiOsModal>
        
        <UiOsBottomBar />
    </div>
</template>

<script lang="ts" setup>
const { logout } = useSanctumAuth();
const user = useSanctumUser();



const modalsVisible = ref({
    terminal: false,
    player: false,
    browser: false
});

function toggleModal(modalId: string) {
    // Changez la visibilité de la modal spécifique
    modalsVisible.value[modalId] = !modalsVisible.value[modalId];
}
</script>
