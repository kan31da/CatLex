import { sharedStyles, spacing } from "../../styles/theme";
import { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { Alert, View, Text, TextInput, Button, Switch, KeyboardAvoidingView, Platform, Image, ScrollView, } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Controller, useForm } from "react-hook-form";
import { useCats } from "../../contexts/CatsContext";
import { useAuth } from "../../contexts/AuthContext";
import { photoErrorMessage, uploadCatPhoto, } from "../../services/myCatsService";
import BirthDatePicker from "../../components/BirthDatePicker";
import CatExtraFields from "../../components/CatExtraFields";

export default function AddCatScreen() {
    const { user } = useAuth();
    const { addCat } = useCats();
    const [isIndoor, setIsIndoor] = useState(false);
    const [description, setDescription] = useState("");
    const [origin, setOrigin] = useState("");
    const [location, setLocation] = useState("");
    const [image, setImage] = useState(null);
    const [imageError, setImageError] = useState(false);
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState("");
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
        if (!user) {
            return;
        }
        if (!image) {
            setImageError(true);
            return;
        }
        try {
            setSaving(true);
            setSaveError("");
            const photoUrl = await uploadCatPhoto(image);
            await addCat({
                name: data.name,
                birthDate: data.birthDate,
                isIndoor,
                photoUrl,
                description,
                origin,
                location,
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
                setImageError(false);
            }
        } catch (error) {
            setSaveError(photoErrorMessage(error));
        }
    };

    const takePhoto = async () => {
        try {
            const permission = await ImagePicker.requestCameraPermissionsAsync();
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
                setImageError(false);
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
                contentContainerStyle={{ padding: spacing.xl, gap: spacing.lg }}
            >
                <Text
                    style={{
                        fontSize: 24,
                        fontWeight: "bold",
                    }}
                >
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
                            style={sharedStyles.input}
                        />
                    )}
                />

                {errors.name && (
                    <Text style={sharedStyles.error}>{errors.name.message}</Text>
                )}

                <Controller
                    control={control}
                    name="birthDate"
                    rules={{
                        required: "Birth date is required",
                    }}
                    render={({ field }) => (
                        <BirthDatePicker value={field.value} onChange={field.onChange} />
                    )}
                />

                {errors.birthDate && (
                    <Text style={sharedStyles.error}>{errors.birthDate.message}</Text>
                )}
                <CatExtraFields
                    description={description}
                    onDescriptionChange={setDescription}
                    origin={origin}
                    onOriginChange={setOrigin}
                    location={location}
                    onLocationChange={setLocation}
                />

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
                        source={{
                            uri: image.uri,
                        }}
                        style={{
                            width: 200,
                            height: 200,
                            alignSelf: "center",
                            borderRadius: 10,
                        }}
                    />
                ) : null}

                <Button title="Choose From Gallery" onPress={pickImage} />

                {Platform.OS !== "web" && (
                    <Button title="Take Photo" onPress={takePhoto} />
                )}

                {imageError && <Text accessibilityRole="alert" style={sharedStyles.error}>Choose or take a photo.</Text>}
                {saveError ? (
                    <Text accessibilityRole="alert" style={sharedStyles.error}>
                        {saveError}
                    </Text>
                ) : null}
                <Button
                    title={saving ? "Saving..." : "Save Cat"}
                    disabled={saving}
                    onPress={() => {
                        setImageError(!image);
                        void handleSubmit(onSubmit)();
                    }}
                />
            </ScrollView>
        </KeyboardAvoidingView>
    );
}
