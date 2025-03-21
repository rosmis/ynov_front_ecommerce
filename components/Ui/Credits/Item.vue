<template>
    <li>
        <div>
            <p v-if="credit.name">{{ credit.name }} -</p>
            <p v-if="credit.role">{{ credit.role }} -</p>
            <div>
                <a
                    v-if="credit.instagramHandle"
                    :href="credit.instagramUrl"
                    target="_blank"
                >
                    <p>@{{ credit.instagramHandle }}</p>
                </a>
                <a
                    v-if="credit.twitterHandle && credit.twitterUrl"
                    :href="credit.twitterUrl"
                    target="_blank"
                >
                    <p>- @{{ credit.twitterHandle }}</p>
                </a>
            </div>
        </div>
    </li>
</template>

<script lang="ts" setup>
interface Credit {
    name: string;
    role: string;
    type: string;
    altText: string;
    instagramUrl: string;
    instagramHandle: string;
    twitterUrl?: string;
    twitterHandle?: string;
}

defineProps<{
    credit: Credit;
}>();
</script>
