export interface AnimationContent {
    class: string;
    content: string;
    duration: number;
    delay?: number;
}

export const animationStartContent: AnimationContent[] = [
    {
        class: "l_1",
        content: `<span
                >Bravo-Six BIOS v4.51PG, A Scarpackage Ally <br />Copyright (C)
                2024, Team Bravo-Six Inc.</span
            ><br /><br />(55XWUQOE) Intel i430VX PCIset (TM)`,
        duration: 0.1,
    },
    {
        class: "l_2",
        content: `Web operated system (ver 2.24)`,
        duration: 0.1,
        delay: 0.5,
    },
    {
        class: "l_3",
        content: `Main Processor : AMD Athlon(tm) Vista Z400+`,
        duration: 0.1,
        delay: 1,
    },
];

export const animationOctetContent: AnimationContent[] = [
    {
        class: "lo_4",
        content: "131072K OK",
        duration: 0.1,
    },
    {
        class: "lo_3",
        content: "262144K OK",
        duration: 0.1,
    },
    {
        class: "lo_2",
        content: "68425K OK",
        duration: 0.1,
    },
    {
        class: "lo_1",
        content: "1088106K OK",
        duration: 0.1,
    },
];

export const mainAnimationContent: AnimationContent[] = [
    {
        class: "l_5",
        content: `Memory Frequency is at <span>200</span> MHz, Dual Channel mode`,
        duration: 0.1,
        delay: 3.3,
    },
    {
        class: "l_6",
        content: `Detecting Primary Master &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;... 512GB
            Internal Storage`,
        duration: 0.1,
        delay: 3.4
    },
    {
        class: "l_7",
        content: `Detecting Primary Slave &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;...
            128GB Internal Storage`,
        duration: 0.1,
        delay: 3.5
    },
    {
        class: "l_8",
        content: `Detecting Secondary Master &nbsp;&nbsp;&nbsp;... None`,
        duration: 0.1,
        delay: 3.6
    },
    {
        class: "l_9",
        content: `Detecting Secondary Slave &nbsp;&nbsp;&nbsp;&nbsp;... None`,
        duration: 0.1,
        delay: 3.7
    },
    {
        class: "l_10",
        content: `Main Processor : Nvidia RTX 3070 <br />
            Memory Test : 1088106KK OK`,
        duration: 0.1,
        delay: 3.9
    },
];
