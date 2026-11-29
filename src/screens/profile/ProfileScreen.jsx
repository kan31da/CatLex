import { View, Button, Text } from "react-native";

import { useAuth } from "../../contexts/AuthContext";

export default function ProfileScreen() {
    const { user, signOut } = useAuth();

    return (
        <View
            style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                gap: 20,
            }}
        >
            <Text>{user?.email}</Text>

            <Button
                title="Logout"
                onPress={signOut}
            />
        </View>
    );
}