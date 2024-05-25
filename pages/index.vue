<template>
    <div class="flex justify-center flex-col items-center h-screen">
        <p>Authenticated</p>
        <pre v-if="user">
            {{ user }}
        </pre>
        <button
            @click="logout"
            class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            type="button"
        >
            Log out
        </button>
        <Terminal/>
    </div>
</template>

<script lang="ts" setup>
const { logout } = useSanctumAuth();
const user = useSanctumUser();
</script>
