import { createNativeStackNavigator } from "@react-navigation/native-stack";
import CommunityCatsScreen from "../screens/cats/CommunityCatsScreen";
import CommunityCatDetailsScreen from "../screens/cats/CommunityCatDetailsScreen";

const Stack = createNativeStackNavigator();

export default function CommunityNavigator() {
    return <Stack.Navigator>
        <Stack.Screen
            name="CommunityList"
            component={CommunityCatsScreen}
            options={{ title: "Cats" }}
        />

        <Stack.Screen
            name="CommunityCatDetails"
            component={CommunityCatDetailsScreen}
            options={{ title: "Cat Details" }}
        />
    </Stack.Navigator>;
}