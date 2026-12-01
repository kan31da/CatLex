import AuthNavigator from "./AuthNavigator";
import MainTabNavigator from "./MainTabNavigator";

import LoadingScreen from "../screens/LoadingScreen";

import { useAuth } from "../contexts/AuthContext";

export default function RootNavigator() {
    const { user, loading } = useAuth();

    if (loading) {
        return <LoadingScreen />;
    }

    return user
        ? <MainTabNavigator />
        : <AuthNavigator />;
}