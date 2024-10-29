<template>
    <div class="notifications">
        <div>
            <img
                src="/img/caption-close.svg"
            />
        </div>
        <div>
            <picture>
                <img :src="icon" :alt="title">
            </picture>
            <div class="info">
                <p class="title">{{ title }}</p>
                <p class="msg">{{ msg }}</p>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
    import { ref, defineProps } from 'vue';


    const props = defineProps<{
        type: string;
        title: string;
        msg: string;
    }>();

    const icon = ref('');
    if (props.type === 'success') {
        icon.value = '/img/modal-icon-valide.png';
    } else if (props.type === 'error') {
        icon.value = '/img/modal-icon-error.png';
    } else if (props.type === 'warning') {
        icon.value = '/img/modal-icon-warning.png';
    }
</script>
