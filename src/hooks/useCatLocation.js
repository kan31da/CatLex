import { useState } from "react";
import * as Location from "expo-location";

export function useCatLocation() {
    const [locating, setLocating] = useState(false);
    const [locationError, setLocationError] = useState("");

    const pickLocation = async () => {
        setLocating(true);
        setLocationError("");
        try {
            const permission = await Location.requestForegroundPermissionsAsync();
            if (!permission.granted)
                throw new Error("Location permission was denied.");
            const position = await Location.getCurrentPositionAsync({
                accuracy: Location.Accuracy.Balanced,
            });
            const [place] = await Location.reverseGeocodeAsync(position.coords);
            const label = [
                place?.city || place?.subregion || place?.region,
                place?.country,
            ]
                .filter(Boolean)
                .join(", ");
            if (!label)
                throw new Error(
                    "Could not determine a city. Please enter it manually."
                );
            return label;
        } catch (error) {
            setLocationError(
                error instanceof Error
                    ? error.message
                    : "Could not determine your location."
            );
            return null;
        } finally {
            setLocating(false);
        }
    };

    return { pickLocation, locating, locationError };
}
