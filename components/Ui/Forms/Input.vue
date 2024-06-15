<template>
    <div class="input-c">
        <!-- <label class="input-l" :for="inputId">{{ label }}</label> -->
        <div id="input-w">
            <input
                v-model="inputValue"
                :id="inputId"
                :type="type"
                :placeholder="placeholder"
                :name="label"
            />
        </div>
        <div id="input-background"></div>
    </div>
</template>

<script lang="ts" setup>
const inputValue = defineModel();

const props = defineProps<{
    label: string;
    placeholder: string;
    type: string;
}>();

const inputId = `input-${props.label.toLowerCase().replace(/\s+/g, "-")}`;
</script>
