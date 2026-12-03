import { useCallback, useEffect, useMemo, useState } from "react";
import { ActivityIndicator, FlatList, Image, Pressable, Text, TextInput, View, Animated } from "react-native";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

import { useAuth } from "../../contexts/AuthContext";
import { getCommunityCats, getFavoriteIds, setFavorite, } from "../../services/myCatsService";

export default function CommunityCatsScreen() {
    const { user } = useAuth();
    const navigation = useNavigation();

    const [cats, setCats] = useState([]);
    const [favorites, setFavorites] = useState([]);
    const [favoritesOnly, setFavoritesOnly] = useState(false);
    const [habitat, setHabitat] = useState("all");
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [busy, setBusy] = useState(null);
    const [error, setError] = useState("");
    const [opacity] = useState(() => new Animated.Value(0));

    useEffect(() => {
        const animation = Animated.timing(opacity, {
            toValue: 1,
            duration: 250,
            useNativeDriver: true,
        });

        animation.start();
        return () => animation.stop();
    }, [opacity]);

    useFocusEffect(
        useCallback(() => {
            let active = true;

            setLoading(true);

            Promise.all([
                getCommunityCats(),
                user ? getFavoriteIds(user.uid) : Promise.resolve([]),
            ])
                .then(([all, ids]) => {
                    if (active) {
                        setCats(all);
                        setFavorites(ids);
                        setError("");
                    }
                })
                .catch(() => {
                    if (active) {
                        setError(
                            "Could not load cats. Check your connection and permissions."
                        );
                    }
                })
                .finally(() => {
                    if (active) setLoading(false);
                });

            return () => {
                active = false;
            };
        }, [user])
    );

    const toggle = async (cat) => {
        if (!user || busy || cat.ownerId === user.uid) return;

        setBusy(cat.id);

        try {
            const adding = !favorites.includes(cat.id);
            await setFavorite(user.uid, cat, adding);

            setFavorites((ids) =>
                adding ? [...ids, cat.id] : ids.filter((id) => id !== cat.id)
            );
            setError("");
        } catch {
            setError(
                "Could not update favorites. Check your connection and permissions."
            );
        } finally {
            setBusy(null);
        }
    };

    const visible = useMemo(
        () =>
            cats.filter(
                (cat) =>
                    (!favoritesOnly ||
                        (favorites.includes(cat.id) &&
                            cat.ownerId !== user?.uid)) &&
                    (habitat === "all" ||
                        (habitat === "indoor"
                            ? cat.isIndoor === true
                            : cat.isIndoor === false)) &&
                    cat.name.toLowerCase().includes(search.toLowerCase())
            ),
        [cats, favoritesOnly, favorites, user?.uid, search, habitat]
    );

    return (
        <Animated.View
            style={{ flex: 1, backgroundColor: "#f7f6fb", opacity }}
        >
            <FlatList
                data={visible}
                keyExtractor={(cat) => cat.id}
                contentContainerStyle={{
                    padding: 16,
                    gap: 12,
                    flexGrow: 1,
                }}
                ListHeaderComponent={
                    <View style={{ gap: 12, marginBottom: 8 }}>
                        <View style={{ flexDirection: "row", gap: 10 }}>
                            {(user ? [false, true] : [false]).map(
                                (isFavorite) => (
                                    <Pressable
                                        key={String(isFavorite)}
                                        accessibilityRole="button"
                                        accessibilityState={{
                                            selected:
                                                favoritesOnly === isFavorite,
                                        }}
                                        onPress={() => {
                                            LayoutAnimation.configureNext(
                                                LayoutAnimation.Presets
                                                    .easeInEaseOut
                                            );
                                            setFavoritesOnly(isFavorite);
                                        }}
                                        style={{
                                            backgroundColor:
                                                favoritesOnly === isFavorite
                                                    ? "#6d5ce7"
                                                    : "#eae8f5",
                                            borderRadius: 12,
                                            padding: 12,
                                        }}
                                    >
                                        <Text
                                            style={{
                                                color:
                                                    favoritesOnly === isFavorite
                                                        ? "white"
                                                        : "#514c68",
                                                fontWeight: "600",
                                            }}
                                        >
                                            {isFavorite
                                                ? "My favorites"
                                                : "All cats"}
                                        </Text>
                                    </Pressable>
                                )
                            )}
                        </View>

                        <View style={{ flexDirection: "row", gap: 8 }}>
                            {["all", "indoor", "outdoor"].map((option) => (
                                <Pressable
                                    key={option}
                                    accessibilityRole="button"
                                    accessibilityState={{
                                        selected: habitat === option,
                                    }}
                                    onPress={() => {
                                        LayoutAnimation.configureNext(
                                            LayoutAnimation.Presets
                                                .easeInEaseOut
                                        );
                                        setHabitat(option);
                                    }}
                                    style={{
                                        backgroundColor:
                                            habitat === option
                                                ? "#6d5ce7"
                                                : "#eae8f5",
                                        borderRadius: 12,
                                        paddingHorizontal: 14,
                                        paddingVertical: 10,
                                    }}
                                >
                                    <Text
                                        style={{
                                            color:
                                                habitat === option
                                                    ? "white"
                                                    : "#514c68",
                                            fontWeight: "600",
                                        }}
                                    >
                                        {option === "all"
                                            ? "All"
                                            : option === "indoor"
                                                ? "Indoor"
                                                : "Outdoor"}
                                    </Text>
                                </Pressable>
                            ))}
                        </View>

                        <TextInput
                            accessibilityLabel="Search cats"
                            value={search}
                            onChangeText={setSearch}
                            placeholder="Search cats"
                            style={{
                                backgroundColor: "white",
                                borderRadius: 12,
                                padding: 12,
                            }}
                        />

                        {error ? (
                            <Text
                                accessibilityRole="alert"
                                style={{ color: "#b42318" }}
                            >
                                {error}
                            </Text>
                        ) : null}
                    </View>
                }
                ListEmptyComponent={
                    loading ? (
                        <ActivityIndicator />
                    ) : (
                        <Text
                            style={{
                                textAlign: "center",
                                color: "#767389",
                                marginTop: 30,
                            }}
                        >
                            {favoritesOnly
                                ? "No favorite cats yet."
                                : "No cats found."}
                        </Text>
                    )
                }
                renderItem={({ item }) => (
                    <View
                        style={{
                            backgroundColor: "white",
                            borderRadius: 18,
                            padding: 12,
                            flexDirection: "row",
                            alignItems: "center",
                            gap: 14,
                        }}
                    >
                        <Pressable
                            accessibilityRole="button"
                            accessibilityLabel={`View ${item.name}`}
                            onPress={() =>
                                navigation.navigate("CommunityCatDetails", {
                                    cat: item,
                                })
                            }
                            style={{
                                flex: 1,
                                flexDirection: "row",
                                alignItems: "center",
                                gap: 14,
                            }}
                        >
                            {item.photoUrl ? (
                                <Image
                                    source={{ uri: item.photoUrl }}
                                    style={{
                                        width: 92,
                                        height: 92,
                                        borderRadius: 13,
                                        backgroundColor: "#eeecf8",
                                    }}
                                />
                            ) : (
                                <View
                                    style={{
                                        width: 92,
                                        height: 92,
                                        borderRadius: 13,
                                        backgroundColor: "#eeecf8",
                                        alignItems: "center",
                                        justifyContent: "center",
                                    }}
                                >
                                    <Ionicons
                                        name="paw"
                                        size={32}
                                        color="#a49acb"
                                    />
                                </View>
                            )}

                            <View style={{ flex: 1, gap: 4 }}>
                                <Text
                                    style={{
                                        fontSize: 18,
                                        fontWeight: "700",
                                        color: "#252239",
                                    }}
                                >
                                    {item.name}
                                </Text>

                                <Text style={{ color: "#767389" }}>
                                    Born {item.birthDate}
                                </Text>

                                {item.description ? (
                                    <Text>{item.description}</Text>
                                ) : null}

                                {item.origin ? (
                                    <Text>Origin: {item.origin}</Text>
                                ) : null}

                                {item.location ? (
                                    <Text>Location: {item.location}</Text>
                                ) : null}

                                <Text style={{ color: "#6d5ce7" }}>
                                    {item.ownerId === user?.uid
                                        ? "Your cat"
                                        : item.isIndoor
                                            ? "Indoor cat"
                                            : "Outdoor cat"}
                                </Text>
                            </View>
                        </Pressable>

                        {user && item.ownerId !== user.uid && (
                            <Pressable
                                accessibilityRole="button"
                                accessibilityLabel={`${favorites.includes(item.id) ? "Remove" : "Add"
                                    } ${item.name} ${favorites.includes(item.id) ? "from" : "to"
                                    } favorites`}
                                disabled={busy !== null}
                                onPress={() => void toggle(item)}
                                hitSlop={10}
                            >
                                <Ionicons
                                    name={
                                        favorites.includes(item.id)
                                            ? "heart"
                                            : "heart-outline"
                                    }
                                    size={27}
                                    color="#e35b83"
                                />
                            </Pressable>
                        )}
                    </View>
                )}
            />
        </Animated.View>
    );
}