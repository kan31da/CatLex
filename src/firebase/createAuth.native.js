import AsyncStorage from "@react-native-async-storage/async-storage";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";

export function createAuth(app) {
    return initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) });
}
