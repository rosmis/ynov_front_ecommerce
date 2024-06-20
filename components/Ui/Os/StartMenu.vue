<template>
    <div class="os-start-menu">
        <div class="profil">Simulacres</div>
        <div class="nav">
            <div class="navigation">
                <div class="items">
                    <div class="item">
                        <img src="/img/computeur-img.png" alt="">
                        <span class="label">computer</span>
                        <div class="arrow"></div>
                    </div>
                    <div class="item">
                        <img src="/img/programs-img.png" alt="">
                        <span class="label">programs</span>
                        <div class="arrow"></div>
                    </div>
                </div>
                <div class="actions">
                    <button class="button-secondary">
                        <figure>
                            <picture>
                                <img src="/img/icon-reload.svg"/>
                            </picture>
                            <figcaption>restart</figcaption>
                        </figure>
                    </button>
                    <button class="button-secondary">
                        <figure>
                            <picture>
                                <img src="/img/icon-shutdown.svg"/>
                            </picture>
                            <figcaption>shutdown</figcaption>
                        </figure>
                    </button>
                </div>
            </div>
            <div class="navigation_render">
                <div class="programs">
                    <template
                            v-for="(icon, index) in reactiveDeskIcons"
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
import { useDeskStore } from "~/store/deskStore";
const { openModalsState, reactiveDeskIcons } = storeToRefs(useDeskStore());
</script>
