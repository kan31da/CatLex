import AsyncStorage from "@react-native-async-storage/async-storage";

export async function loadCached(key, fetchData) {
    try {
        const data = await fetchData();
        try {
            await AsyncStorage.setItem(key, JSON.stringify(data));
        }
        catch { /* Ignore cache write failures. */ }
        return data;
    }
    catch (error) {
        const cached = await AsyncStorage.getItem(key);
        if (cached !== null)
            return JSON.parse(cached);
        throw error;
    }
}
