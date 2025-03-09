<template>
    <div>
        <PostHogFeatureFlag name="pre-release">
            <UiBootWrapper />
        </PostHogFeatureFlag>

        <slot />

        <UiOsNotificationWrapper />
    </div>
</template>
