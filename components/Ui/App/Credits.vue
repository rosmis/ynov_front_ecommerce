<template>
    <div>
        <div>
            <p>CREDITS</p>
        </div>

        <div
            v-for="(group, type) in groupedCredits"
            :key="type"
            class="credit-group"
        >
            <h2>{{ type }}:</h2>
            <ul>
                <CreditItem
                    v-for="(credit, index) in group"
                    :key="index"
                    :credit="credit"
                />
            </ul>
        </div>
        <div class="credit-group">
            <h2>SPECIAL THANKS:</h2>
            <ul>
                <ul>
                    <li>zack</li>
                    <li>samy</li>
                    <li>tavae</li>
                    <li>foutaizz</li>
                    <li>samuel</li>
                    <li>mathis</li>
                </ul>
            </ul>
        </div>

        <div class="d">
            <p>
                2025 SCARPACKAGE™ official website. This website is 100%
                handcrafted. We thank all the people that helped us to make this
                exist. The best is yet to come.
            </p>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { computed } from "vue";
import CreditItem from "../Credits/Item.vue";

const credits = [
    {
        name: "goofyvanbozo",
        role: "",
        type: "BUISNESS ANGELS",
        altText: "goofyvanbozo avatar",
        instagramUrl: "https://www.instagram.com/goofyvanbozo/",
        instagramHandle: "goofyvanbozo",
        twitterUrl: undefined,
        twitterHandle: undefined,
    },
    {
        name: "ia00111",
        role: "",
        type: "BUISNESS ANGELS",
        altText: "ia00111 avatar",
        instagramUrl: "https://www.instagram.com/ia00111/",
        instagramHandle: "ia00111",
        twitterUrl: undefined,
        twitterHandle: undefined,
    },
    {
        name: "noclue",
        role: "UX/UI",
        type: "WEBSITE",
        altText: "noclue avatar",
        instagramUrl: "https://www.instagram.com/nocluuue/",
        instagramHandle: "nocluuue",
        twitterUrl: undefined,
        twitterHandle: undefined,
    },
    {
        name: "Simulacres",
        role: "Front end dév",
        type: "WEBSITE",
        altText: "simulacres avatar",
        instagramUrl: "https://www.instagram.com/remi.clauss/",
        instagramHandle: "remi.clauss",
        twitterUrl: undefined,
        twitterHandle: undefined,
    },
    {
        name: "Rosmis",
        role: "Full stack dév",
        type: "WEBSITE",
        altText: "rosmis avatar",
        instagramUrl: "https://www.instagram.com/rosmis/",
        instagramHandle: "rosmis",
        twitterUrl: undefined,
        twitterHandle: undefined,
    },
    {
        name: "okdeadend",
        role: "Graphic Designer",
        type: "GFX/3D",
        altText: "okdeadend avatar",
        instagramUrl: "https://www.instagram.com/okdeadend/",
        instagramHandle: "okdeadend",
        twitterUrl: undefined,
        twitterHandle: undefined,
    },
    {
        name: "charles bedel",
        role: "3D Artist",
        type: "GFX/3D",
        altText: "nomorecihan avatar",
        instagramUrl: "https://www.instagram.com/charles.bedel/",
        instagramHandle: "charles.bedel",
        twitterUrl: undefined,
        twitterHandle: undefined,
    },
    {
        name: "nomorecihan",
        role: "Motion Designer",
        type: "GFX/3D",
        altText: "nomorecihan avatar",
        instagramUrl: "https://www.instagram.com/nomorecihan/",
        instagramHandle: "nomorecihan",
        twitterUrl: undefined,
        twitterHandle: undefined,
    },
];

const groupedCredits = computed(() => {
    const groups: Record<string, typeof credits> = {};
    credits.forEach((credit) => {
        if (!groups[credit.type]) {
            groups[credit.type] = [];
        }
        groups[credit.type].push(credit);
    });
    return groups;
});
</script>
