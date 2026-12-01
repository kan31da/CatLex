import { createNativeStackNavigator } from "@react-navigation/native-stack";

import CatListScreen from "../screens/cats/CatListScreen";

const Stack = createNativeStackNavigator();

export default function HomeNavigator() {
    return (
        <Stack.Navigator>
            <Stack.Screen
                name="CatList"
                component={CatListScreen}
                options={{ title: "Cat Breeds" }}
            />
        </Stack.Navigator>
    );
}