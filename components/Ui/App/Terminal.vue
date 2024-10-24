<template>
    <div ref="terminalRef" />
</template>

<script lang="ts" setup>
import { useTerminalStore } from "~/store/terminalStore";
import type { DeskType } from "~/types/deskTypes";

defineProps<{ modalType: DeskType }>();

const terminalRef = ref<HTMLDivElement | null>(null);
const terminalStore = useTerminalStore();

onMounted(async () => {
    if (!terminalRef.value) return;
    const { Terminal } = await import("@xterm/xterm");

    const term = new Terminal({
        cols: 96,
        rows: 27,
    });

    await terminalStore.init(term, terminalRef.value);

    terminalStore.readLine();
});
</script>
