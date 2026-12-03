import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import HomeNavigator from "./HomeNavigator";
import MyCatsNavigator from "./MyCatsNavigator";
import ProfileScreen from "../screens/profile/ProfileScreen";
import CommunityNavigator from "./CommunityNavigator";
import { colors } from "../styles/theme";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const Tab = createBottomTabNavigator();

export default function MainTabNavigator() {
    const insets = useSafeAreaInsets();
    return (<Tab.Navigator screenOptions={({ route }) => ({
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: "#9290a3",
        tabBarStyle: {
            backgroundColor: colors.surface,
            borderTopColor: "#eeedf3",
            height: 64 + insets.bottom,
            paddingTop: 6,
            paddingBottom: Math.max(insets.bottom, 8),
        },
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text,
        tabBarLabelStyle: { fontSize: 12, fontWeight: "600" },
        tabBarIcon: ({ color, size, focused }) => {
            const name = route.name === "Home" ? (focused ? "home" : "home-outline") : route.name === "MyCatsTab" ? (focused ? "paw" : "paw-outline") : route.name === "Community" ? (focused ? "heart" : "heart-outline") : (focused ? "person" : "person-outline");
            return <Ionicons name={name} size={size} color={color} />;
        },
    })}>
        <Tab.Screen name="Home" component={HomeNavigator} options={{ headerShown: false }} />
        <Tab.Screen name="MyCatsTab" component={MyCatsNavigator} options={{ title: "My Cats", headerShown: false }} />
        <Tab.Screen name="Community" component={CommunityNavigator} options={{ title: "Cats", headerShown: false }} />
        <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: "Profile" }} />
    </Tab.Navigator>);
}
