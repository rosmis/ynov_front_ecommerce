<template>
    <div class="animLoading" ref="animation_wrapper">
        <img
            v-for="(value, key) in startImgsDict"
            ref="start_img"
            :src="`/img/loading/${key}.webp`"
            :alt="value"
            :class="key"
        />

        <p
            v-for="item in animationStartContent"
            v-html="item.content"
            :class="item.class"
            ref="start_content"
        />

        <div class="lo" ref="octet_wrapper">
            <p>Memory Test :</p>
            <div>
                <p
                    v-for="octet in animationOctetContent"
                    v-html="octet.content"
                    class="loa"
                    :class="octet.class"
                    ref="loa"
                />
            </div>
        </div>

        <p
            v-for="content in mainAnimationContent"
            v-html="content.content"
            :class="content.class"
            ref="main_content"
        />

        <div class="b">
            <p class="l_13" ref="delete_setup">
                Press <span>DEL</span> to enter SETUP
            </p>
            <p class="l_11" ref="escape_setup">
                , Press <span>ESC</span> to skip memory test
            </p>
        </div>
    </div>
</template>

<script lang="ts">
const startImgsDict: Record<string, string> = {
    lg_bonnome: "icone chargement",
    lg_spk: "icone chargement spk",
};
</script>

<script lang="ts" setup>
import { IziBaiz, R } from "izibaiz";
import {
    animationOctetContent,
    animationStartContent,
    mainAnimationContent,
} from "~/types/animationTypes";

const emit = defineEmits(["biosLoaded"]);

const animationWrapper = useTemplateRef<HTMLDivElement | null>(
    "animation_wrapper"
);

const startImgs = useTemplateRef<HTMLDivElement[] | null>("start_img");
const startContent = useTemplateRef<HTMLDivElement[] | null>("start_content");
const octetContent = useTemplateRef<HTMLDivElement[] | null>("loa");
const mainContent = useTemplateRef<HTMLDivElement[] | null>("main_content");

const deleteSetup = useTemplateRef<HTMLDivElement | null>("delete_setup");
const escapeSetup = useTemplateRef<HTMLDivElement | null>("escape_setup");
const octetWrapper = useTemplateRef<HTMLDivElement | null>("octet_wrapper");

onMounted(() => {
    startImgs.value?.forEach((el) =>
        new IziBaiz().fromTo(el, { opacity: 0 }, { opacity: 1, duration: 1.5 })
    );

    startContent.value?.forEach((el, index) =>
        new IziBaiz().fromTo(
            el,
            { opacity: 0 },
            {
                opacity: 1,
                duration: animationStartContent[index].duration,
                delay: animationStartContent[index]?.delay ?? 0,
            }
        )
    );

    // Press DEL to enter SETUP
    if (deleteSetup.value) {
        new IziBaiz().fromTo(
            deleteSetup.value,
            { opacity: 0 },
            { opacity: 1, duration: 0.1 }
        );
    }

    // Octet wrapper
    if (octetWrapper.value) {
        new IziBaiz().fromTo(
            octetWrapper.value,
            { opacity: 0 },
            { opacity: 1, duration: 0.1, delay: 1.2 }
        );
    }

    octetContent.value?.forEach((el, index) =>
        setTimeout(() => {
            new IziBaiz().fromTo(
                el,
                { opacity: 0 },
                {
                    opacity: 1,
                    duration: animationOctetContent[index].duration,
                    delay: animationOctetContent[index]?.delay ?? 1.5,
                }
            );

            // keep last octet visible
            if (octetContent.value && index === octetContent.value.length - 1)
                return;

            new IziBaiz().fromTo(
                el,
                { opacity: 1 },
                { opacity: 0, duration: 0.1, delay: 2 }
            );
        }, index * 500)
    );

    // Press ESC to skip memory test
    if (escapeSetup.value) {
        new IziBaiz().fromTo(
            escapeSetup.value,
            { opacity: 0 },
            { opacity: 1, duration: 0.1, delay: 3.2 }
        );
    }

    mainContent.value?.forEach((el, index) =>
        new IziBaiz().fromTo(
            el,
            { opacity: 0 },
            {
                opacity: 1,
                duration: mainAnimationContent[index].duration,
                delay: mainAnimationContent[index]?.delay ?? 3.3,
            }
        )
    );

    if (animationWrapper.value) {
        new IziBaiz().fromTo(
            animationWrapper.value,
            { opacity: 1 },
            {
                opacity: 0,
                duration: 0.1,
                delay: 4.2,
                onComplete: () => emit("biosLoaded"),
            }
        );
    }
});
</script>
