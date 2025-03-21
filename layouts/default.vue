<template>
    <div class="desktop__page">
        <PostHogFeatureFlag name="pre-release">
            <UiBootWrapper />
        </PostHogFeatureFlag>

        <PostHogFeatureFlag name="kernel-failure">
            <p class="kernel_failure">
                Well done, you’ve crashed the server, we’re currently upgrading
                the capacities, come back in 10min ! 🤣
            </p>
        </PostHogFeatureFlag>

        <div class="background-img">
            <UiWebglCanvas />
        </div>

        <slot />

        <UiOsNotificationWrapper />
    </div>
</template>
