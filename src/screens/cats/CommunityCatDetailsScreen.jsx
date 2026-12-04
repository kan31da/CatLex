import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, View, } from "react-native";
import { usePreventRemove } from "@react-navigation/native";
import { useAuth } from "../../contexts/AuthContext";
import { setFavorite } from "../../services/myCatsService";
import { catDetailsStyles } from "../../styles/catDetailsStyles";
import { colors, radius, spacing } from "../../styles/theme";

export default function CommunityCatDetailsScreen({ route }) {
    const { cat } = route.params;
    const { user } = useAuth();
    const [favorite, setFavoriteState] = useState(route.params.isFavorite);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");

    usePreventRemove(busy, () => {});

    const toggleFavorite = async () => {
        if (!user || user.uid === cat.ownerId || busy) return;
        setBusy(true);
        setError("");
        try {
            await setFavorite(user.uid, cat, !favorite);
            setFavoriteState(!favorite);
        } catch {
            setError("Could not update favorites. Please try again.");
        } finally {
            setBusy(false);
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.content}>
            {cat.photoUrl ? (
                <Image source={{ uri: cat.photoUrl }} style={styles.photo} />
            ) : (
                <View style={[styles.photo, styles.placeholder]}>
                    <Ionicons name="paw" size={64} color={colors.placeholderIcon} />
                </View>
            )}
            <Text style={styles.name}>{cat.name}</Text>
            <Text style={styles.badge}>
                {cat.isIndoor ? "Indoor cat" : "Outdoor cat"}
            </Text>
            <View style={styles.card}>
                <Text style={styles.label}>Birth date</Text>
                <Text style={styles.value}>{cat.birthDate || "Not provided"}</Text>
                <Text style={styles.label}>Origin</Text>
                <Text style={styles.value}>{cat.origin || "Not provided"}</Text>
                <Text style={styles.label}>Location</Text>
                <Text style={styles.value}>{cat.location || "Not provided"}</Text>
                <Text style={styles.label}>Description</Text>
                <Text style={styles.value}>
                    {cat.description || "No description yet."}
                </Text>
            </View>
            {user && user.uid !== cat.ownerId && (
                <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ disabled: busy, selected: favorite }}
                    disabled={busy}
                    onPress={() => void toggleFavorite()}
                    style={[styles.favoriteButton, busy && styles.disabled]}
                >
                    <Ionicons
                        name={favorite ? "heart" : "heart-outline"}
                        size={22}
                        color="white"
                    />
                    <Text style={styles.favoriteText}>
                        {busy
                            ? "Saving..."
                            : favorite
                                ? "Remove from favorites"
                                : "Add to favorites"}
                    </Text>
                </Pressable>
            )}
            {error ? (
                <Text accessibilityRole="alert" style={styles.error}>
                    {error}
                </Text>
            ) : null}
        </ScrollView>
    );
}

const styles = {
    ...catDetailsStyles,
    ...StyleSheet.create({
        favoriteButton: {
            backgroundColor: colors.primary,
            borderRadius: radius.button,
            padding: 14,
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            gap: spacing.sm,
        },
        favoriteText: { color: colors.surface, fontWeight: "700" },
        disabled: { opacity: 0.6 },
        error: { color: colors.danger },
    }),
};
