<template>
    <div class="mobile">
        <div class="head">
            <NuxtLink :to="{ name: 'index' }">
                <p>scarpackage<br />offical_supply</p>
            </NuxtLink>
        </div>

        <UiWebglCanvas />

        <slot />
    </div>
</template>
