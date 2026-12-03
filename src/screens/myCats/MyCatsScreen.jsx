import { useCallback, useState } from "react";
import { ActivityIndicator, FlatList, Image, Pressable, StyleSheet, Text, View, } from "react-native";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { useCats } from "../../contexts/CatsContext";
import { catDetailsStyles } from "../../styles/catDetailsStyles";
import { colors, radius, spacing } from "../../styles/theme";

export default function MyCatsScreen() {
    const navigation = useNavigation();
    const { cats, loadCats } = useCats();
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    useFocusEffect(
        useCallback(() => {
            let active = true;
            void loadCats()
                .then(() => {
                    if (active) setError("");
                })
                .catch(() => {
                    if (active) setError("Could not load your cats. Please try again.");
                })
                .finally(() => {
                    if (active) setLoading(false);
                });
            return () => {
                active = false;
            };
        }, [loadCats])
    );

    return (
        <View style={styles.screen}>
            <FlatList
                data={cats}
                refreshing={refreshing}
                onRefresh={() => {
                    setRefreshing(true);
                    void loadCats()
                        .then(() => setError(""))
                        .catch(() =>
                            setError("Could not load your cats. Please try again.")
                        )
                        .finally(() => setRefreshing(false));
                }}
                keyExtractor={(item) => item.id}
                contentContainerStyle={catDetailsStyles.content}
                ListHeaderComponent={
                    <View>
                        <View
                            style={{
                                flexDirection: "row",
                                alignItems: "center",
                                justifyContent: "space-between",
                                marginBottom: 12,
                            }}
                        >
                            <View>
                                <Text style={{ color: colors.muted, marginTop: 4 }}>
                                    Your feline family
                                </Text>
                            </View>
                            <Pressable
                                accessibilityRole="button"
                                onPress={() => navigation.navigate("AddCat")}
                                style={styles.addButton}
                            >
                                <Text style={styles.addText}>+ Add cat</Text>
                            </Pressable>
                        </View>
                        {error ? (
                            <Text accessibilityRole="alert" style={styles.error}>
                                {error}
                            </Text>
                        ) : null}
                    </View>
                }
                ListEmptyComponent={
                    loading ? (
                        <ActivityIndicator />
                    ) : (
                        <Text style={styles.empty}>
                            {error || "No cats yet. Add your first cat to get started."}
                        </Text>
                    )
                }
                renderItem={({ item }) => (
                    <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={`View ${item.name}`}
                        onPress={() =>
                            navigation.navigate("CatDetails", { catId: item.id })
                        }
                        style={styles.card}
                    >
                        {item.photoUrl ? (
                            <Image
                                source={{ uri: item.photoUrl }}
                                style={catDetailsStyles.communityPhoto}
                            />
                        ) : (
                            <View
                                style={[
                                    catDetailsStyles.communityPhoto,
                                    catDetailsStyles.placeholder,
                                ]}
                            >
                                <Ionicons name="paw" size={32} color={colors.placeholderIcon} />
                            </View>
                        )}
                        <View style={{ flex: 1, gap: 5 }}>
                            <Text
                                style={{ fontSize: 18, fontWeight: "700", color: colors.text }}
                            >
                                {item.name}
                            </Text>
                            <Text style={{ color: colors.muted }}>Born {item.birthDate}</Text>
                            <Text style={catDetailsStyles.badge}>
                                {item.isIndoor ? "Indoor cat" : "Outdoor cat"}
                            </Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color={colors.muted} />
                    </Pressable>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.background },
    addButton: {
        backgroundColor: colors.primary,
        borderRadius: 14,
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.md,
    },
    addText: { color: colors.surface, fontWeight: "700" },
    error: { color: colors.danger },
    empty: { color: colors.muted, textAlign: "center", marginTop: 40 },
    card: {
        backgroundColor: colors.surface,
        borderRadius: radius.card,
        padding: spacing.md,
        flexDirection: "row",
        alignItems: "center",
        gap: 15,
    },
});
