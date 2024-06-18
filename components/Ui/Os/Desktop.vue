<template>
   <div ref="desk" class="desk" @click="unfocused" >
        <slot />
   </div>
</template>

<script lang="ts" setup>

const desk = ref<HTMLDivElement | null>(null);

function unfocused(event : any){
    if (desk.value) {
        desk.value.querySelectorAll('.os-icon').forEach(el=>{
           if(event.target != el) el.classList.remove('focused')
        })
    }
}
</script>
