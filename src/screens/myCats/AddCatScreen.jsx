import { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { View, Text, TextInput, Button, Switch, KeyboardAvoidingView, Platform, } from "react-native";
import { Controller, useForm } from "react-hook-form";

import { useCats } from "../../contexts/CatsContext";
import { useAuth } from "../../contexts/AuthContext";

export default function AddCatScreen() {
    const { user } = useAuth();
    const { addCat } = useCats();
    const [isIndoor, setIsIndoor] = useState(false);
    const navigation = useNavigation();

    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm({
        defaultValues: {
            name: "",
            birthDate: "",
        },
    });

    const onSubmit = async (data) => {
        if (!user) return;

        await addCat({
            name: data.name,
            birthDate: data.birthDate,
            isIndoor,
            ownerId: user.uid,
        });

        navigation.goBack();
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
            <View style={{ flex: 1, padding: 20, gap: 15 }}>
                <Text style={{ fontSize: 24, fontWeight: "bold" }}>
                    Add New Cat
                </Text>

                <Controller
                    control={control}
                    name="name"
                    rules={{
                        required: "Name is required",
                        minLength: {
                            value: 3,
                            message: "Name must be at least 3 characters",
                        },
                    }}
                    render={({ field: { onChange, value } }) => (
                        <TextInput
                            placeholder="Cat Name"
                            value={value}
                            onChangeText={onChange}
                            style={{
                                borderWidth: 1,
                                padding: 10,
                                borderRadius: 8,
                            }}
                        />
                    )}
                />
                {errors.name && (
                    <Text style={{ color: "red" }}>
                        {errors.name.message}
                    </Text>
                )}

                <Controller
                    control={control}
                    name="birthDate"
                    rules={{ required: "Birth date is required" }}
                    render={({ field: { onChange, value } }) => (
                        <TextInput
                            placeholder="Birth Date"
                            value={value}
                            onChangeText={onChange}
                            style={{
                                borderWidth: 1,
                                padding: 10,
                                borderRadius: 8,
                            }}
                        />
                    )}
                />
                {errors.birthDate && (
                    <Text style={{ color: "red" }}>
                        {errors.birthDate.message}
                    </Text>
                )}

                <View
                    style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                    }}
                >
                    <Text>Indoor Cat</Text>
                    <Switch
                        value={isIndoor}
                        onValueChange={setIsIndoor}
                    />
                </View>

                <Button
                    title="Save Cat"
                    onPress={handleSubmit(onSubmit)}
                />
            </View>
        </KeyboardAvoidingView>
    );
}