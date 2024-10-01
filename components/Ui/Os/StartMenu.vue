<template>
    <div class="os-start-menu">
        <div class="profil" v-if="user">{{ user.name }}</div>
        <div class="nav">
            <div class="navigation">
                <div class="items">
                    <div class="item" @mouseenter="toggleComputer">
                        <div>
                            <img src="/img/computeur-img.png" alt="">
                            <span class="label">computer</span>
                        </div>
                        <div class="arrow"></div>
                    </div>
                    <div class="item" @mouseenter="togglePrograms" @mouseleave="togglePrograms">
                        <div>
                            <img src="/img/programs-img.png" alt="">
                            <span class="label">programs</span>
                        </div>
                        <div class="arrow"></div>
                    </div>
                </div>
                <div class="actions">
                    <button class="button-secondary">
                        <figure>
                            <picture>
                                <img src="/img/icon-reload.svg"/>
                            </picture>
                        </figure>
                    </button>
                    <button class="button-secondary" ref="shutdown">
                        <figure>
                            <picture>
                                <img src="/img/icon-shutdown.svg"/>
                            </picture>
                        </figure>
                    </button>
                </div>
            </div>
            <!-- <div class="navigation_render" ref="navigation_render">
                <div class="programs" ref="programs">
                    <template
                            v-for="(icon, index) in reactiveDeskIcons"
                            :key="`icon-${index}`"
                        >
                        <UiOsIconTab :icon="icon" />
                    </template>
                </div>
            </div> -->
        </div>
    </div>
</template>

<script lang="ts" setup>
import { useDeskStore } from "~/store/deskStore";
const user = useSanctumUser();
const shutdown = ref<HTMLButtonElement | null>(null);
const { logout } = useSanctumAuth();
const { openModalsState, reactiveDeskIcons } = storeToRefs(useDeskStore());
const programs = ref<HTMLDivElement | null>(null);
const navigation_render = ref<HTMLDivElement | null>(null);

let programsIsActive = false

function togglePrograms(event: MouseEvent){
    if(programsIsActive && navigation_render.value.contains(event.target as Node)){
        console.log(!navigation_render.value.contains(event.target as Node));
        
        programsIsActive = false
        programs.value.style.display = 'none'
    }else{
        programsIsActive = true
        programs.value.style.display = 'block'
    }
}
function toggleComputer(){

}


onMounted(() => {
    if (shutdown.value) {
        shutdown.value.onclick = logout;
    }
});
</script>
