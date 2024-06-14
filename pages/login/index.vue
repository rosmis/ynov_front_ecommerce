<template>
    <div class="login__page">
        <div class="background-img">
            <img src="/img/wallpaper-login.jpg" alt="">
        </div>
        <pre v-if="user">
            {{ user }}
        </pre>
        <form class="form">
            <UiFormsInput 
                v-model=credentials.email
                label="email" 
                placeholder="login"
                type="email"
                @keydown.enter="login(credentials)"
                @keydown.esc="logout"
                />

            <UiFormsInput 
                v-model=credentials.password
                label="password" 
                placeholder="password"
                type="password"
                @keydown.enter="login(credentials)"
                @keydown.esc="logout"
                />
        </form>
        <UiOsIcon 
            ImgUrl="/img/terminal-img.png"
            ImgAlt="Terminal Icon" 
            label="spk_console" 
            data-modal="term"
            @click="openModal"
        />

        <UiOsModal :class="{ 'visible': isModalVisible }">
            <Terminal />
        </UiOsModal>
    </div>
</template>

<script lang="ts" setup>
const { login, logout } = useSanctumAuth();
const user = useSanctumUser();

const credentials = ref({
    email: "test@example.com",
    password: "password",
});
const isModalVisible = ref(false);

function openModal() {
    if(isModalVisible.value === true){
        isModalVisible.value = false;
    }else{
        isModalVisible.value = true;
    }
   
}
</script>
