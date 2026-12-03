const BASE_URL = "https://api.thecatapi.com/v1";

const API_KEY = process.env.EXPO_PUBLIC_CAT_API_KEY;

export async function getFeaturedCat() {
    const response = await fetch(`${BASE_URL}/images/search?limit=1`, {
        headers: { "x-api-key": API_KEY || "" },
    });

    if (!response.ok) {
        throw new Error(`Failed to fetch a cat image: ${response.status}`);
    }

    const images = await response.json();

    if (!images[0]?.url) {
        throw new Error("No cat image was returned.");
    }

    return images[0];
}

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