<template>
    <div ref="terminalRef" />
</template>

<script lang="ts" setup>
//TODO rollback for production (isolate different import depending on APP_ENV)
import XTerm, { Terminal } from "@xterm/xterm";
import { useTerminalStore } from "~/store/terminalStore";
import type { DeskType } from "~/types/deskTypes";

defineProps<{ modalType: DeskType }>();

const term = new Terminal();

const terminalRef = ref<HTMLDivElement | null>(null);
const terminalStore = useTerminalStore();

onMounted(async () => {
    if (!terminalRef.value) return;

    await terminalStore.init(term, terminalRef.value);

    terminalStore.readLine();
});

onUnmounted(() => term.dispose());
</script>
