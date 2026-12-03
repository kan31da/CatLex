import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import { Ionicons } from "@expo/vector-icons";
import HomeNavigator from "./HomeNavigator";
import MyCatsNavigator from "./MyCatsNavigator";
import ProfileScreen from "../screens/profile/ProfileScreen";
import CommunityNavigator from "./CommunityNavigator";

const Tab = createBottomTabNavigator();

export default function MainTabNavigator() {
    return (
        <Tab.Navigator screenOptions={({ route }) => ({
            tabBarActiveTintColor: "#6d5ce7",
            tabBarInactiveTintColor: "#9290a3",
            tabBarStyle: { backgroundColor: "#fff", borderTopColor: "#eeedf3", paddingTop: 8 },
            tabBarLabelStyle: { fontSize: 12, fontWeight: "600" },
            tabBarIcon: ({ color, size, focused }) => {
                const name = route.name === "Home" ? (focused ? "home" : "home-outline") : route.name === "MyCatsTab" ? (focused ? "paw" : "paw-outline") : route.name === "Community" ? (focused ? "heart" : "heart-outline") : (focused ? "person" : "person-outline");
                return <Ionicons name={name} size={size} color={color} />;
            },
        })}>
            <Tab.Screen name="Home" component={HomeNavigator} />
            <Tab.Screen name="MyCatsTab" component={MyCatsNavigator} options={{ title: "My Cats" }} />
            <Tab.Screen name="Community" component={CommunityNavigator} options={{ title: "Cats", headerShown: false }} />
            <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
    );
}