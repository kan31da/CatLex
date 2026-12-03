import { createNativeStackNavigator } from "@react-navigation/native-stack";

import MyCatsScreen from "../screens/myCats/MyCatsScreen";
import AddCatScreen from "../screens/myCats/AddCatScreen";
import EditCatScreen from "../screens/myCats/EditCatScreen";
import MyCatDetailsScreen from "../screens/myCats/MyCatDetailsScreen";

const Stack = createNativeStackNavigator();

export default function MyCatsNavigator() {
    return (
        <Stack.Navigator>
            <Stack.Screen
                name="MyCats"
                component={MyCatsScreen}
                options={{ title: "My Cats" }}
            />

            <Stack.Screen
                name="AddCat"
                component={AddCatScreen}
            />

            <Stack.Screen
                name="CatDetails"
                component={MyCatDetailsScreen}
                options={{ title: "Cat Details" }}
            />

            <Stack.Screen
                name="EditCat"
                component={EditCatScreen}
            />
        </Stack.Navigator>
    );
}