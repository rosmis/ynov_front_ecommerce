<template>
    <li>
        <button ref="icon" class="os-icon" @click="focused">
            <figure>
                <picture>
                    <img :src="imgUrl" :alt="imgAlt" />
                </picture>
                <figcaption>{{ label }}</figcaption>
            </figure>
        </button>
    </li>
</template>

<script lang="ts" setup>
    const props = defineProps<{
        imgUrl: string;
        imgAlt: string;
        label: string;
    }>();

    const icon = ref<HTMLButtonElement | null>(null);

    function focused(){
        if (icon.value) {
            icon.value.classList.add('focused');
        }
    }
</script>
