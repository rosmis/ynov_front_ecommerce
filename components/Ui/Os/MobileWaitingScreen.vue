<template>
    <div class="waiting_screen">
        <PostHogFeatureFlag name="pre-release">
            <p>
                [admin] : <br />
                Welcome to the official SCARPACKAGE website. A desktop is
                required to get access to the website.<br /><br />
                Mobile version of this website will be available in :
                <br /><br />
            </p>
        </PostHogFeatureFlag>

        <UiOsTimer
            :releaseDate="new Date('2025-03-22T23:59:59')"
            @timer:finished="$emit('timer:finished')"
        />
    </div>
</template>
