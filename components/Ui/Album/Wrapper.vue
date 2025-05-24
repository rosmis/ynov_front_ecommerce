<template>
    <div class="pin-wrapper">
        <template v-if="!isCodeCorrect">
            <label :class="{ error: isError }">
                {{ isError ? "Incorrect code" : "Enter passcode" }}
            </label>
            <UiFormsInput
                v-model="inputValue"
                label="password"
                placeholder="code"
                type="password"
                maxlength="6"
                @keydown="handleKeydown"
                readonly
            />

            <div class="buttons">
                <button
                    v-for="n in 10"
                    :key="n % 10"
                    @mousedown="onDigitPress((n % 10).toString())"
                    :class="[
                        'button-variant',
                        { '--active': activeDigit === (n % 10).toString() },
                    ]"
                >
                    {{ n % 10 }}
                </button>
            </div>
        </template>

        <div v-else class="correct-code">
            <p>27/05/2025 12:00:00 GMT+1</p>
            <p>
                NO MUSIC <br />
                The code you’ve received is reserved solely for those who earned
                it by acquiring the T-shirt.
            </p>
            <p>
                If you choose to share it, out of laziness, impatience, or
                simply because you lack the resolve to see things through, you
                will sabotage the experience for those who still have the
                courage to continue.
            </p>
            <p>The choice is yours. And so are the consequences.</p>
        </div>
    </div>
</template>

<script lang="ts" setup>
const config = useRuntimeConfig();

const CORRECT_CODE = config.public.codeDigitsAnswer;
const inputValue = ref("");
const isError = ref(false);
const isCodeCorrect = ref(false);

const activeDigit = ref<string | null>(null);

const onDigitPress = (digit: string) => {
    activeDigit.value = digit;
    appendDigit(digit);
};

const clearActiveDigit = () => {
    activeDigit.value = null;
};

const reset = () => {
    inputValue.value = "";
    isError.value = true;
    setTimeout(() => {
        isError.value = false;
    }, 1500);
};

const submit = () => {
    if (inputValue.value !== CORRECT_CODE) {
        reset();
        return;
    }

    isCodeCorrect.value = true;
};

const appendDigit = (digit: string) => {
    if (inputValue.value.length < 6) {
        inputValue.value += digit;
        if (inputValue.value.length === 6) {
            submit();
        }
    }
};

const handleKeydown = (e: KeyboardEvent) => {
    if (e.key >= "0" && e.key <= "9") {
        appendDigit(e.key);
    } else if (e.key === "Backspace") {
        inputValue.value = inputValue.value.slice(0, -1);
    }
};

onMounted(() => {
    window.addEventListener("keydown", handleKeydown);
    window.addEventListener("keydown", handleKeydown);
    window.addEventListener("mouseup", clearActiveDigit);
});

onUnmounted(() => {
    window.removeEventListener("keydown", handleKeydown);
    window.removeEventListener("keydown", handleKeydown);
    window.removeEventListener("mouseup", clearActiveDigit);
});
</script>
