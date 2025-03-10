<template>
    <div class="mobile">
        <div class="head">
            <NuxtLink :to="{ name: 'index' }">
                <p>scarpackage<br />officical_supply</p>
            </NuxtLink>
        </div>

        <PostHogFeatureFlag name="pre-release">
            <UiOsModalMobile />
        </PostHogFeatureFlag>

        <UiWebglCanvas />

        <slot />
    </div>
</template>
