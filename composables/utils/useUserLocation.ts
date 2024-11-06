interface IpLookupResponse {
    ip: string;
    country: string;
    country_code: string;
    is_eu: boolean;
    city: string;
    continent: string;
    latitude: number;
    longitude: number;
    time_zone: string;
    postal_code: string;
    subdivision: string;
    subdivision2: string;
    network: string;
    org: string;
    asn: string;
    asn_network: string;
    threat: {
        is_proxy: boolean;
    };
}

export const useUserLocation = async () => {
    const timezone = ref<string>("Europe/Paris");
    const gmtOffset = ref<string>("+1");

    try {
        const response = await fetch(
            "https://www.iplocate.io/api/lookup/?apikey=5f05e938ec808cefb7eb1978bb4fd2ab"
        );
        const data: IpLookupResponse = await response.json();

        timezone.value = data.time_zone || "Europe/Paris";
    } catch (error) {
        console.error(
            "Erreur lors de la récupération des données de localisation :",
            error
        );
    }

    return {
        timezone,
        gmtOffset,
    };
};
