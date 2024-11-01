<template>
    <li>
        <picture>
            <img :src="credit.avatar" :alt="credit.altText" />
        </picture>
        <div>
            <p>{{ credit.name }}</p>
            <p>{{ credit.role }}</p>
            <div>
                <a :href="credit.instagramUrl" target="_blank">
                    <picture>
                        <img
                            src="/img/insta-icon.svg"
                            alt="Instagram icon"
                            loading="lazy"
                        />
                    </picture>
                    <p>@{{ credit.instagramHandle }}</p>
                </a>
                <a
                    v-if="credit.twitterHandle && credit.twitterUrl"
                    :href="credit.twitterUrl"
                    target="_blank"
                >
                    <picture>
                        <img
                            src="/img/x-icon.svg"
                            alt="Twitter icon"
                            loading="lazy"
                        />
                    </picture>
                    <p>@{{ credit.twitterHandle }}</p>
                </a>
            </div>
        </div>
    </li>
</template>

<script lang="ts" setup>
interface Credit {
    name: string;
    role: string;
    avatar: string;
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
