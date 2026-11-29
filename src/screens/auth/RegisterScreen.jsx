import { colors, sharedStyles, spacing } from "../../styles/theme";
import { useState } from "react";
import { View, Text, TextInput, Button, KeyboardAvoidingView, Platform, ScrollView, } from "react-native";
import { Controller, useForm, useWatch } from "react-hook-form";
import { registerUser } from "../../services/authService";

export default function RegisterScreen() {
    const [firebaseError, setFirebaseError] = useState("");
    
    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const password = useWatch({ control, name: "password" });

    const onSubmit = async (data) => {
        try {
            setFirebaseError("");
            await registerUser(data.email, data.password);
        } catch (error) {
            setFirebaseError(error.message);
        }
    };

    const handleRegisterPress = () => {
        void handleSubmit(onSubmit)();
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
            <ScrollView
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={{ flexGrow: 1 }}
            >
                <View
                    style={{
                        flex: 1,
                        justifyContent: "center",
                        padding: spacing.xl,
                        gap: spacing.md,
                    }}
                >
                    <Text
                        style={{
                            fontSize: 28,
                            fontWeight: "bold",
                            textAlign: "center",
                            marginBottom: 20,
                        }}
                    >
                        Register
                    </Text>

                    {/* Email */}

                    <Controller
                        control={control}
                        name="email"
                        rules={{
                            required: "Email is required",
                            pattern: {
                                value: /\S+@\S+\.\S+/,
                                message: "Please enter a valid email",
                            },
                        }}
                        render={({ field: { onChange, value } }) => (
                            <TextInput
                                placeholder="Email"
                                autoCapitalize="none"
                                keyboardType="email-address"
                                value={value}
                                onChangeText={onChange}
                                style={sharedStyles.input}
                            />
                        )}
                    />

                    {errors.email && (
                        <Text style={sharedStyles.error}>{errors.email.message}</Text>
                    )}

                    {/* Password */}

                    <Controller
                        control={control}
                        name="password"
                        rules={{
                            required: "Password is required",
                            minLength: {
                                value: 6,
                                message: "Password must be at least 6 characters",
                            },
                        }}
                        render={({ field: { onChange, value } }) => (
                            <TextInput
                                placeholder="Password"
                                secureTextEntry
                                value={value}
                                onChangeText={onChange}
                                style={sharedStyles.input}
                            />
                        )}
                    />

                    {errors.password && (
                        <Text style={sharedStyles.error}>{errors.password.message}</Text>
                    )}

                    {/* Confirm Password */}

                    <Controller
                        control={control}
                        name="confirmPassword"
                        rules={{
                            required: "Please confirm your password",
                            validate: (value) =>
                                value === password || "Passwords do not match",
                        }}
                        render={({ field: { onChange, value } }) => (
                            <TextInput
                                placeholder="Confirm Password"
                                secureTextEntry
                                value={value}
                                onChangeText={onChange}
                                style={sharedStyles.input}
                            />
                        )}
                    />

                    {errors.confirmPassword && (
                        <Text style={sharedStyles.error}>
                            {errors.confirmPassword.message}
                        </Text>
                    )}

                    {firebaseError ? (
                        <Text
                            style={{
                                color: colors.danger,
                                textAlign: "center",
                            }}
                        >
                            {firebaseError}
                        </Text>
                    ) : null}

                    <Button title="Register" onPress={handleRegisterPress} />
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}
