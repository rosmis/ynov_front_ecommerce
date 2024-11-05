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
        allowTransparency: false,
        lineHeight: 1.1,
        theme: {
            background: "#000000",
        },
    });

    await terminalStore.init(term, terminalRef.value);

    const termRows: HTMLDivElement | null =
        terminalRef.value.querySelector(".xterm-rows");

    // windows OS terminal fix - set content terminal on top on image canva
    termRows?.style.setProperty("z-index", "50");
    termRows?.style.setProperty("position", "relative");

    terminalStore.readLine();
});

onUnmounted(terminalStore.resetAll);
</script>
