<template>
    <div class="input-c">
        <!-- <label class="input-l" :for="inputId">{{ label }}</label> -->
        <div id="input-w">
            <input :value="modelValue" @input="updateInput" :id="inputId" :type="type" :placeholder="placeholder" :name="label" />
        </div>
        <div id="input-background"></div>
    </div>
</template>

<script lang="ts" setup>

    const model = defineModel()

    const props = defineProps<{
        label: string;
        placeholder: string;
        type: string;
        modelValue: string;  // Used for v-model
    }>()

    // Define the emits function to emit updates to modelValue
    const emits = defineEmits(['update:modelValue']);

    // Function to handle input event and emit the value to the parent
    const updateInput = (event: Event) => {
        const input = event.target as HTMLInputElement;
        emits('update:modelValue', input.value);
    };

    const inputId = `input-${props.label.toLowerCase().replace(/\s+/g, '-')}`
</script>