import { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { Alert, Button, Image, KeyboardAvoidingView, Platform, ScrollView, Switch, Text, TextInput, View, } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Controller, useForm } from "react-hook-form";

import { useCats } from "../../contexts/CatsContext";
import { useAuth } from "../../contexts/AuthContext";
import { photoErrorMessage, uploadCatPhoto, } from "../../services/myCatsService";

export default function AddCatScreen() {
    const { user } = useAuth();
    const { addCat } = useCats();
    const navigation = useNavigation();

    const [isIndoor, setIsIndoor] = useState(false);
    const [image, setImage] = useState(null);
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState("");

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

        try {
            setSaving(true);
            setSaveError("");

            const photoUrl = image ? await uploadCatPhoto(image) : "";

            await addCat({
                name: data.name,
                birthDate: data.birthDate,
                isIndoor,
                photoUrl,
            });

            navigation.goBack();
        } catch (error) {
            console.error(error);
            setSaveError(photoErrorMessage(error));
        } finally {
            setSaving(false);
        }
    };

    const pickImage = async () => {
        try {
            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ["images"],
                quality: 0.8,
            });

            if (!result.canceled) {
                setImage(result.assets[0]);
            }
        } catch (error) {
            setSaveError(photoErrorMessage(error));
        }
    };

    const takePhoto = async () => {
        try {
            const permission =
                await ImagePicker.requestCameraPermissionsAsync();

            if (!permission.granted) {
                Alert.alert(
                    "Camera access needed",
                    "Allow camera access to take a photo."
                );
                return;
            }

            const result = await ImagePicker.launchCameraAsync({
                quality: 0.8,
            });

            if (!result.canceled) {
                setImage(result.assets[0]);
            }
        } catch (error) {
            setSaveError(photoErrorMessage(error));
        }
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
            <ScrollView
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={{ padding: 20, gap: 15 }}
            >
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
                    render={({ field }) => (
                        <TextInput
                            placeholder="Cat Name"
                            value={field.value}
                            onChangeText={field.onChange}
                            style={inputStyle}
                        />
                    )}
                />

                {errors.name ? (
                    <Text style={errorStyle}>{errors.name.message}</Text>
                ) : null}

                <Controller
                    control={control}
                    name="birthDate"
                    rules={{ required: "Birth date is required" }}
                    render={({ field }) => (
                        <TextInput
                            placeholder="Birth Date"
                            value={field.value}
                            onChangeText={field.onChange}
                            style={inputStyle}
                        />
                    )}
                />

                {errors.birthDate ? (
                    <Text style={errorStyle}>
                        {errors.birthDate.message}
                    </Text>
                ) : null}

                <View
                    style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                    }}
                >
                    <Text>Indoor Cat</Text>
                    <Switch value={isIndoor} onValueChange={setIsIndoor} />
                </View>

                {image ? (
                    <Image
                        source={{ uri: image.uri }}
                        style={{
                            width: 200,
                            height: 200,
                            alignSelf: "center",
                            borderRadius: 10,
                        }}
                    />
                ) : null}

                <Button title="Choose From Gallery" onPress={pickImage} />

                {Platform.OS !== "web" ? (
                    <Button title="Take Photo" onPress={takePhoto} />
                ) : null}

                {saveError ? (
                    <Text accessibilityRole="alert" style={errorStyle}>
                        {saveError}
                    </Text>
                ) : null}

                <Button
                    title={saving ? "Saving..." : "Save Cat"}
                    disabled={saving}
                    onPress={() => void handleSubmit(onSubmit)()}
                />
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const inputStyle = {
    borderWidth: 1,
    padding: 10,
    borderRadius: 8,
};

const errorStyle = {
    color: "#b42318",
};