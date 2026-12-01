const BASE_URL = "https://api.thecatapi.com/v1";

const API_KEY = process.env.EXPO_PUBLIC_CAT_API_KEY;

export async function getBreeds() {
    const response = await fetch(
        `${BASE_URL}/breeds`,
        {
            headers: {
                "x-api-key": API_KEY ?? "",
            },
        }
    );

    if (!response.ok) {
        throw new Error(
            `Failed to fetch breeds: ${response.status}`
        );
    }

    return response.json();
}