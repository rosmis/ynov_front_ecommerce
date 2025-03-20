import type { User } from "~/types/deskTypes";

export default defineNuxtRouteMiddleware((to) => {
    const nuxtApp = useNuxtApp();
    const user = useSanctumUser<User>();
    const isMobile = nuxtApp.$device.isMobile;
    const { isFeatureEnabled } = usePostHogFeatureFlag();

    if (isMobile && to.path === "/login") {
        return navigateTo({ name: "index" });
    }

    if (
        isMobile &&
        to.name === "products-id" &&
        !isFeatureEnabled("pre-release")
    ) {
        return navigateTo({ name: "index" });
    }

    if (!isMobile && to.name === "products-id") {
        return navigateTo({ name: "index" });
    }

    if (!user.value && !isMobile && to.path !== "/login") {
        return navigateTo({ name: "login" });
    }

    if (user.value && !isMobile && to.path === "/login") {
        return navigateTo({ name: "index" });
    }
});
