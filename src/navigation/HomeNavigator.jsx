import { createNativeStackNavigator } from "@react-navigation/native-stack";

import CatListScreen from "../screens/cats/CatListScreen";
import CatDetailsScreen from "../screens/cats/CatDetailsScreen";

const Stack = createNativeStackNavigator();

export default function HomeNavigator() {
    return (
        <Stack.Navigator>
            <Stack.Screen
                name="CatList"
                component={CatListScreen}
                options={{ title: "Cat Breeds" }}
            />

            <Stack.Screen
                name="CatDetails"
                component={CatDetailsScreen}
                options={{
                    title: "Details",
                }}
            />
        </Stack.Navigator>
    );
}