<template>
    <pre>
        {{ data }}
    </pre>
</template>

<script lang="ts" setup>
import { useCustomFetch } from "~/services/useApiFetch";

// const data = api.get("/api/products");
const { data }: { data: any } = useCustomFetch("/api/products");
</script>
