<template>
    <div class="desktop__page">
        <PostHogFeatureFlag name="pre-release">
            <UiBootWrapper />
        </PostHogFeatureFlag>

        <div class="background-img">
            <UiWebglCanvas />
        </div>

        <slot />

        <UiOsNotificationWrapper />
    </div>
</template>
