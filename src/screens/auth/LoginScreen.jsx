import { View, Button, Text } from "react-native";

import { useAuth } from "../../contexts/AuthContext";

export default function LoginScreen() {
    const { signIn } = useAuth();

    return (
        <View
            style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                gap: 20,
            }}
        >
            <Text>Login Screen</Text>

            <Button
                title="Fake Login"
                onPress={() =>
                    signIn({
                        email: "test@test.com",
                    })
                }
            />
        </View>
    );
}