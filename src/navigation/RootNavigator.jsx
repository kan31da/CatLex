import AuthNavigator from "./AuthNavigator";
import MainTabNavigator from "./MainTabNavigator";

import { useAuth } from "../contexts/AuthContext";

export default function RootNavigator() {
    const { user } = useAuth();

    return user ? (
        <MainTabNavigator />
    ) : (
        <AuthNavigator />
    );
}