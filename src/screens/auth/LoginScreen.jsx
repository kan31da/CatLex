import { colors, sharedStyles, spacing } from "../../styles/theme";
import { useState } from "react";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import {
    View,
    TextInput,
    Button,
    Text,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
} from "react-native";
import { useForm, Controller } from "react-hook-form";
import { useNavigation } from "@react-navigation/native";
import { loginUser } from "../../services/authService";

export default function LoginScreen() {
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm({
        defaultValues: {
            email: "",
            password: "",
        },
    });
    const onSubmit = async (data) => {
        try {
            setLoading(true);
            setError("");
            await loginUser(data.email, data.password);
        } catch {
            setError("Invalid email or password.");
        } finally {
            setLoading(false);
        }
    };
    const navigation = useNavigation();
    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
            <ScrollView
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={{
                    flexGrow: 1,
                    justifyContent: "center",
                    padding: spacing.xl,
                    gap: spacing.md,
                }}
            >
                <View
                    style={{
                        flex: 1,
                        justifyContent: "center",
                        padding: spacing.xl,
                        gap: spacing.md,
                    }}
                >
                    <View style={{ alignItems: "center", marginBottom: 20, gap: 10 }}>
                        <View
                            style={{
                                width: 90,
                                height: 90,
                                borderRadius: 45,
                                backgroundColor: colors.placeholder,
                                alignItems: "center",
                                justifyContent: "center",
                            }}
                        >
                            <MaterialCommunityIcons
                                name="cat"
                                size={58}
                                color={colors.primary}
                            />
                        </View>
                        <Text
                            style={{ fontSize: 30, fontWeight: "700", color: colors.text }}
                        >
                            Welcome to CatLex
                        </Text>
                        <Text
                            style={{
                                textAlign: "center",
                                color: colors.muted,
                                fontSize: 16,
                                lineHeight: 22,
                            }}
                        >
                            Discover cat breeds and keep track of your feline family.
                        </Text>
                    </View>
                    <Controller
                        control={control}
                        name="email"
                        rules={{
                            required: "Email required",
                        }}
                        render={({ field }) => (
                            <TextInput
                                placeholder="Email"
                                autoCapitalize="none"
                                value={field.value}
                                onChangeText={field.onChange}
                                style={sharedStyles.input}
                            />
                        )}
                    />
                    {errors.email && (
                        <Text style={sharedStyles.error}>{errors.email.message}</Text>
                    )}

                    <Controller
                        control={control}
                        name="password"
                        rules={{
                            required: "Password required",
                        }}
                        render={({ field }) => (
                            <TextInput
                                secureTextEntry
                                placeholder="Password"
                                value={field.value}
                                onChangeText={field.onChange}
                                style={sharedStyles.input}
                            />
                        )}
                    />
                    {errors.password && (
                        <Text style={sharedStyles.error}>{errors.password.message}</Text>
                    )}

                    {error ? (
                        <Text
                            style={{
                                color: colors.danger,
                            }}
                        >
                            {error}
                        </Text>
                    ) : null}

                    <Button
                        title={loading ? "Loading..." : "Login"}
                        onPress={() => {
                            void handleSubmit(onSubmit)();
                        }}
                        disabled={loading}
                    />

                    <Button
                        title="Create Account"
                        onPress={() => navigation.navigate("Register")}
                    />
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}
