<template>
    <div class="os-start-menu">
        <div class="profil" v-if="user">{{ user.name }}</div>
        <div class="nav">
            <div class="navigation">
                <div class="items">
                    <div class="item" @mouseenter="toggleComputer" @mouseleave="toggleComputer">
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
            <div class="navigation_render" ref="navigation_render">
                <div class="programs" ref="programs" @mouseenter="keepPrograms" @mouseleave="togglePrograms">
                    <template
                            v-for="(icon, index) in reactiveDeskIcons"
                            :key="`icon-${index}`"
                        >
                        <UiOsIconTab :icon="icon" />
                    </template>
                </div>
                <div class="computer" ref="computer" @mouseenter="keepComputer" @mouseleave="toggleComputer">
                    <p>blal</p>
                </div>
            </div>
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
const computer = ref<HTMLDivElement | null>(null);
const navigation_render = ref<HTMLDivElement | null>(null);

let programsIsActive = false
let keepProgramsIsActive = false

let ComputerIsActive = false
let keepComputerIsActive = false

function keepPrograms(event: MouseEvent){
    if(keepProgramsIsActive === false){
        keepProgramsIsActive = true
    }else{
        keepProgramsIsActive = false
    }
}
function togglePrograms(event: MouseEvent){
    if(programsIsActive === false){
        programsIsActive = true
        programs.value.style.display = 'block'
    }else if(keepProgramsIsActive === false){
        programsIsActive = false
        keepProgramsIsActive = false
        programs.value.style.display = 'none'
    }
}
function toggleComputer(){
    if(ComputerIsActive === false){
        ComputerIsActive = true
        computer.value.style.display = 'block'
    }else if(keepProgramsIsActive === false){
        ComputerIsActive = false
        keepComputerIsActive = false
        computer.value.style.display = 'none'
    }
}
function keepComputer(event: MouseEvent){
    if(keepComputerIsActive === false){
        keepComputerIsActive = true
    }else{
        keepComputerIsActive = false
    }
}

onMounted(() => {
    if (shutdown.value) {
        shutdown.value.onclick = logout;
    }
});
</script>
