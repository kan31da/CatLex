import { colors, sharedStyles, spacing } from "../../styles/theme";
import { useEffect, useState } from "react";
import { Alert, Button, Image, KeyboardAvoidingView, Platform, ScrollView, Switch, Text, TextInput, View, } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import * as ImagePicker from "expo-image-picker";
import { getCat, photoErrorMessage, uploadCatPhoto, } from "../../services/myCatsService";
import { useCats } from "../../contexts/CatsContext";
import BirthDatePicker from "../../components/BirthDatePicker";
import CatExtraFields from "../../components/CatExtraFields";

export default function EditCatScreen() {
    const route = useRoute();
    const navigation = useNavigation();
    const { editCat, removeCat } = useCats();
    const { catId } = route.params;
    const [name, setName] = useState("");
    const [birthDate, setBirthDate] = useState("");
    const [description, setDescription] = useState("");
    const [origin, setOrigin] = useState("");
    const [location, setLocation] = useState("");
    const [isIndoor, setIsIndoor] = useState(false);
    const [photoUrl, setPhotoUrl] = useState("");
    const [newImage, setNewImage] = useState(null);
    const [loading, setLoading] = useState(true);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;
        getCat(catId)
            .then((cat) => {
                if (!active) return;
                setName(cat.name);
                setBirthDate(cat.birthDate);
                setIsIndoor(cat.isIndoor);
                setPhotoUrl(cat.photoUrl ?? "");
                setDescription(cat.description ?? "");
                setOrigin(cat.origin ?? "");
                setLocation(cat.location ?? "");
            })
            .catch(() => {
                if (active)
                    setError("Could not load this cat. Please go back and try again.");
            })
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => {
            active = false;
        };
    }, [catId]);

    const pickImage = async () => {
        try {
            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ["images"],
                quality: 0.8,
            });
            if (!result.canceled) setNewImage(result.assets[0]);
        } catch {
            setError("Could not open your photos. Please try again.");
        }
    };

    const save = async () => {
        const trimmedName = name.trim();
        if (trimmedName.length < 3) {
            setError("Name must be at least 3 characters.");
            return;
        }
        if (!birthDate.trim()) {
            setError("Enter a birth date.");
            return;
        }
        setBusy(true);
        setError("");
        try {
            const updatedPhoto = newImage ? await uploadCatPhoto(newImage) : photoUrl;
            await editCat(catId, {
                name: trimmedName,
                birthDate: birthDate.trim(),
                isIndoor,
                photoUrl: updatedPhoto,
                description,
                origin,
                location,
            });
            navigation.goBack();
        } catch (error) {
            setError(photoErrorMessage(error));
        } finally {
            setBusy(false);
        }
    };

    const remove = () =>
        Alert.alert("Delete cat?", "This will remove this cat from your list.", [
            { text: "Cancel", style: "cancel" },
            {
                text: "Delete",
                style: "destructive",
                onPress: () => {
                    setBusy(true);
                    void removeCat(catId)
                        .then(() => navigation.popTo("MyCats"))
                        .catch(() =>
                            setError("Could not delete this cat. Please try again.")
                        )
                        .finally(() => setBusy(false));
                },
            },
        ]);

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <ScrollView
                style={{ flex: 1 }}
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={{ padding: spacing.xl, gap: spacing.lg }}
            >
                {newImage || photoUrl ? (
                    <Image
                        source={{ uri: newImage?.uri || photoUrl }}
                        style={{
                            width: 180,
                            height: 180,
                            borderRadius: 20,
                            alignSelf: "center",
                        }}
                    />
                ) : null}
                <Button
                    title={photoUrl || newImage ? "Change photo" : "Add photo"}
                    onPress={pickImage}
                    disabled={loading || busy}
                />
                <TextInput
                    accessibilityLabel="Cat name"
                    value={name}
                    onChangeText={setName}
                    placeholder="Name"
                    style={sharedStyles.input}
                />
                <BirthDatePicker value={birthDate} onChange={setBirthDate} />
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
                    <Text>Indoor cat</Text>
                    <Switch value={isIndoor} onValueChange={setIsIndoor} />
                </View>
                {error ? (
                    <Text accessibilityRole="alert" style={sharedStyles.error}>
                        {error}
                    </Text>
                ) : null}
                <Button
                    title={busy ? "Saving..." : "Save changes"}
                    onPress={() => void save()}
                    disabled={busy || loading}
                />
                <Button
                    title="Delete cat"
                    color={colors.danger}
                    onPress={remove}
                    disabled={busy || loading}
                />
            </ScrollView>
        </KeyboardAvoidingView>
    );
}
