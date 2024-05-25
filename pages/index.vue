<template>
    <div class="flex justify-center items-center h-screen">
        <pre v-if="user">
            {{ user }}
        </pre>
        <form class="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
            <div class="mb-4">
                <label
                    class="block text-gray-700 text-sm font-bold mb-2"
                    for="email"
                >
                    email
                </label>
                <input
                    v-model="credentials.email"
                    class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    id="email"
                    type="text"
                    placeholder="Enter your email"
                />
            </div>
            <div class="mb-6">
                <label
                    class="block text-gray-700 text-sm font-bold mb-2"
                    for="password"
                >
                    Password
                </label>
                <input
                    v-model="credentials.password"
                    class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                />
            </div>
            <div class="flex items-center justify-between">
                <button
                    @click="login(credentials)"
                    class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                    type="button"
                >
                    Sign In
                </button>
                <button
                    @click="logout"
                    class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                    type="button"
                >
                    Log out
                </button>
            </div>
        </form>
    </div>
</template>

<script lang="ts" setup>
const { login, logout } = useSanctumAuth();
const user = useSanctumUser();

const credentials = ref({
    email: "test@example.com",
    password: "password",
});

async function test () {
    const response = await fetch('http://localhost:80/api/test');
    const data = await response.json();
    console.log(data);
}
</script>
