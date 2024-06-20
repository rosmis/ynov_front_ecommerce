export function useCustomFetch<T>(
    url: string,
    options?: { [key: string]: any }
) {
    const config = useRuntimeConfig();
    const xsrfToken = useCookie("XSRF-TOKEN");

    return useFetch<T>(url, {
        baseURL: config.public.apiBase,
        credentials: "include",
        headers: {
            "X-XSRF-TOKEN": xsrfToken.value || "",
        },
        ...options,
    });
}
