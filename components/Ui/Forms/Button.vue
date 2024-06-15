<template>
    <button :class="buttonClass" @click.prevent="handleClick">
        {{ label }}
    </button>
</template>

<script lang="ts" setup>
defineProps({
    label: String,
    type: {
        type: String,
        default: "button",
    },
    buttonClass: {
        type: String,
        default: "button-primary",
    },
});
const emits = defineEmits(["submit"]);

const handleClick = () => emits("submit");
</script>
