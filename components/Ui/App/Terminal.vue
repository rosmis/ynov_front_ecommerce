<template>
    <div ref="terminalRef" />
</template>

<script lang="ts" setup>
import { useTerminalStore } from "~/store/terminalStore";

const terminalRef = ref<HTMLDivElement | null>(null);
const terminalStore = useTerminalStore();

onMounted(async () => {
    if (!terminalRef.value) return;
    const { Terminal } = await import("@xterm/xterm");

    const term = new Terminal({
        cols: 96,
        rows: 29,
        allowTransparency: true,
    });

    await terminalStore.init(term, terminalRef.value);

    terminalStore.readLine();
});
</script>
