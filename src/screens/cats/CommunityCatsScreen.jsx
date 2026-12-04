import { useCallback, useEffect, useMemo, useState } from "react";
import { ActivityIndicator, Animated, FlatList, Image, LayoutAnimation, Pressable, Text, TextInput, View, } from "react-native";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../../contexts/AuthContext";
import { getCommunityCats, getFavoriteIds, setFavorite, } from "../../services/myCatsService";
import { catDetailsStyles as styles } from "../../styles/catDetailsStyles";
import { colors } from "../../styles/theme";

export default function CommunityCatsScreen() {
    const { user } = useAuth();
    const navigation = useNavigation();
    const [cats, setCats] = useState([]);
    const [favorites, setFavorites] = useState([]);
    const [favoritesOnly, setFavoritesOnly] = useState(false);
    const [habitat, setHabitat] = useState("all");
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [busyCats, setBusyCats] = useState([]);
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
            {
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
                        if (active)
                            setError(
                                "Could not load cats. Check your connection and permissions."
                            );
                    })
                    .finally(() => {
                        if (active) setLoading(false);
                    });
            }
            return () => {
                active = false;
            };
        }, [user])
    );

    const refreshCats = useCallback(async () => {
        setRefreshing(true);
        try {
            const [all, ids] = await Promise.all([
                getCommunityCats(),
                user ? getFavoriteIds(user.uid) : Promise.resolve([]),
            ]);
            setCats(all);
            setFavorites(ids);
            setError("");
        } catch {
            setError("Could not load cats. Check your connection and permissions.");
        } finally {
            setRefreshing(false);
        }
    }, [user]);

    const toggle = async (cat) => {
        if (!user || busyCats.includes(cat.id) || cat.ownerId === user.uid) return;
        setBusyCats((ids) => [...ids, cat.id]);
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
            setBusyCats((ids) => ids.filter((id) => id !== cat.id));
        }
    };

    const visible = useMemo(
        () =>
            cats.filter(
                (cat) =>
                    (!favoritesOnly ||
                        (favorites.includes(cat.id) && cat.ownerId !== user?.uid)) &&
                    (habitat === "all" ||
                        (habitat === "indoor"
                            ? cat.isIndoor === true
                            : cat.isIndoor === false)) &&
                    cat.name.toLowerCase().includes(search.toLowerCase())
            ),
        [cats, favoritesOnly, favorites, user?.uid, search, habitat]
    );

    return (
        <Animated.View style={styles.communityScreen}>
            <FlatList
                data={visible}
                keyExtractor={(cat) => cat.id}
                contentContainerStyle={styles.content}
                refreshing={refreshing}
                onRefresh={refreshCats}
                ListHeaderComponent={
                    <View style={styles.communityHeader}>
                        <View style={styles.communityFilters}>
                            {(user ? [false, true] : [false]).map((isFavorite) => (
                                <Pressable
                                    key={String(isFavorite)}
                                    accessibilityRole="button"
                                    accessibilityState={{
                                        selected: favoritesOnly === isFavorite,
                                    }}
                                    onPress={() => {
                                        LayoutAnimation.configureNext(
                                            LayoutAnimation.Presets.easeInEaseOut
                                        );
                                        setFavoritesOnly(isFavorite);
                                    }}
                                    style={[
                                        styles.communityFilter,
                                        favoritesOnly === isFavorite &&
                                        styles.communityFilterSelected,
                                    ]}
                                >
                                    <Text
                                        style={[
                                            styles.communityFilterText,
                                            favoritesOnly === isFavorite &&
                                            styles.communityFilterTextSelected,
                                        ]}
                                    >
                                        {isFavorite ? "My favorites" : "All cats"}
                                    </Text>
                                </Pressable>
                            ))}
                        </View>
                        <View style={styles.communityFilters}>
                            {["all", "indoor", "outdoor"].map((option) => (
                                <Pressable
                                    key={option}
                                    accessibilityRole="button"
                                    accessibilityState={{ selected: habitat === option }}
                                    onPress={() => {
                                        LayoutAnimation.configureNext(
                                            LayoutAnimation.Presets.easeInEaseOut
                                        );
                                        setHabitat(option);
                                    }}
                                    style={[
                                        styles.communityFilter,
                                        habitat === option && styles.communityFilterSelected,
                                    ]}
                                >
                                    <Text
                                        style={[
                                            styles.communityFilterText,
                                            habitat === option && styles.communityFilterTextSelected,
                                        ]}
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
                            style={styles.communitySearch}
                        />
                        {error ? (
                            <Text accessibilityRole="alert" style={styles.communityError}>
                                {error}
                            </Text>
                        ) : null}
                    </View>
                }
                ListEmptyComponent={
                    loading ? (
                        <ActivityIndicator />
                    ) : (
                        <Text style={styles.communityMessage}>
                            {favoritesOnly ? "No favorite cats yet." : "No cats found."}
                        </Text>
                    )
                }
                renderItem={({ item }) => (
                    <View style={[styles.card, styles.communityCard]}>
                        <Pressable
                            accessibilityRole="button"
                            accessibilityLabel={`View ${item.name}`}
                            disabled={busyCats.includes(item.id)}
                            onPress={() =>
                                navigation.navigate("CommunityCatDetails", {
                                    cat: item,
                                    isFavorite: favorites.includes(item.id),
                                })
                            }
                            style={styles.communityCardLink}
                        >
                            {item.photoUrl ? (
                                <Image
                                    source={{ uri: item.photoUrl }}
                                    style={styles.communityPhoto}
                                />
                            ) : (
                                <View style={[styles.communityPhoto, styles.placeholder]}>
                                    <Ionicons
                                        name="paw"
                                        size={32}
                                        color={colors.placeholderIcon}
                                    />
                                </View>
                            )}
                            <View style={styles.communityInfo}>
                                <Text style={styles.name}>{item.name}</Text>
                                <Text style={styles.label}>Born {item.birthDate}</Text>
                                {item.description ? <Text>{item.description}</Text> : null}
                                {item.origin ? <Text>Origin: {item.origin}</Text> : null}
                                {item.location ? <Text>Location: {item.location}</Text> : null}
                                <Text style={styles.badge}>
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
                                disabled={busyCats.includes(item.id)}
                                onPress={() => void toggle(item)}
                                hitSlop={10}
                            >
                                {busyCats.includes(item.id) ? (
                                    <ActivityIndicator size="small" color={colors.favorite} />
                                ) : (
                                    <Ionicons
                                        name={favorites.includes(item.id) ? "heart" : "heart-outline"}
                                        size={27}
                                        color={colors.favorite}
                                    />
                                )}
                            </Pressable>
                        )}
                    </View>
                )}
            />
        </Animated.View>
    );
}
