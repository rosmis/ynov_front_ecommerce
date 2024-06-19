<template>
    <div class="container">
        <div ref="terminalRef"></div>
    </div>
</template>

<script lang="ts" setup>
import { Terminal } from "@xterm/xterm";
import { useTerminalStore } from "~/store/terminalStore";
import type { DeskType } from "~/types/deskTypes";

defineProps<{ modalType: DeskType }>();

const term = new Terminal();
const terminalRef = ref<HTMLDivElement | null>(null);
const terminalStore = useTerminalStore();

onMounted(() => {
    if (!terminalRef.value) return;

    term.open(terminalRef.value);
    terminalStore.init(term);

    terminalStore.readLine();
});
</script>
