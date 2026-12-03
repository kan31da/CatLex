import { useNavigation } from "@react-navigation/native";
import { ActivityIndicator, FlatList, Image, Text, TextInput, TouchableOpacity, View, Button, } from "react-native";
import { useEffect, useMemo, useState, useCallback } from "react";

import { getBreeds, getFeaturedCat } from "../../api/catApi";

function shuffle(array) { //TODO TODO TODO remove
    let currentIndex = array.length;

    while (currentIndex != 0) {

        let randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;

        [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
}

export default function CatListScreen() {
    const navigation = useNavigation();

    const [cats, setCats] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [search, setSearch] = useState("");
    const [featured, setFeatured] = useState(null);
    const [featuredLoading, setFeaturedLoading] = useState(false);
    const [error, setError] = useState("");

    const filteredCats = useMemo(() => cats.filter((cat) =>
        cat.name
            .toLowerCase()
            .includes(search.toLowerCase())
    ), [cats, search]);

    const loadFeatured = async () => {
        setFeaturedLoading(true);
        try { setFeatured(await getFeaturedCat()); }
        catch { setFeatured(null); }
        finally { setFeaturedLoading(false); }
    };


    const loadCats = useCallback(async (isActive) => {
        try {
            const data = await getBreeds();
            shuffle(data);//TODO TODO TODO remove
            if (isActive()) {
                setCats(data);
                setError("");
            }
        } catch (error) {
            console.error("Cat API Error:", error);
            if (isActive()) setError("Could not load breeds. Pull down to retry.");
        } finally {
            if (isActive()) setLoading(false);
        }
    }, []);

    useEffect(() => {
        let active = true;
        void Promise.resolve().then(() => loadCats(() => active));
        return () => { active = false; };
    }, [loadCats]);

    useEffect(() => {
        let active = true;
        getFeaturedCat().then((image) => { if (active) setFeatured(image); }).catch(() => { });
        return () => { active = false; };
    }, []);

    const refreshCats = async () => {
        setRefreshing(true);

        try {
            await loadCats();
        } finally {
            setRefreshing(false);
        }
    };

    if (loading) {
        return (
            <View
                style={{
                    flex: 1,
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                <ActivityIndicator size="large" />
            </View>
        );
    }

    return (
        <FlatList
            data={filteredCats}
            initialNumToRender={8}
            maxToRenderPerBatch={8}
            windowSize={7}
            refreshing={refreshing}
            onRefresh={refreshCats}
            keyExtractor={(item) => item.id}
            ListHeaderComponent={
                <View style={{ paddingBottom: 8 }}>
                    <Text style={{ fontSize: 22, fontWeight: "700", margin: 12 }}>Discover cats</Text>
                    {featured && <Image source={{ uri: featured.url }} style={{ height: 220, marginHorizontal: 12, borderRadius: 14, backgroundColor: "#eeecf8" }} />}
                    <Button title={featuredLoading ? "Loading..." : featured ? "Show another cat" : "Load a cat photo"} disabled={featuredLoading} onPress={() => void loadFeatured()} />
                    <Text style={{ fontSize: 20, fontWeight: "700", marginHorizontal: 12, marginTop: 16 }}>Explore breeds</Text>
                    <TextInput
                        placeholder="Search breed..."
                        value={search}
                        onChangeText={setSearch}
                        style={{
                            borderWidth: 1,
                            borderColor: "#ddd",
                            margin: 10,
                            padding: 10,
                            borderRadius: 8,
                            backgroundColor: "#fff",
                        }}
                    />
                    {error ? <Text accessibilityRole="alert" style={{ color: "#b42318", marginHorizontal: 12 }}>{error}</Text> : null}
                </View>
            }
            renderItem={({ item }) => (
                <TouchableOpacity
                    onPress={() =>
                        navigation.navigate("CatDetails", {
                            breed: item,
                        })
                    }
                >
                    <View
                        style={{
                            padding: 16,
                            borderBottomWidth: 1,
                            borderBottomColor: "#ddd",
                        }}
                    >
                        {item.image?.url && (
                            <Image
                                source={{ uri: item.image.url }}
                                style={{
                                    width: 100,
                                    height: 100,
                                    borderRadius: 10,
                                    marginBottom: 10,
                                }}
                            />
                        )}

                        <Text
                            style={{
                                fontSize: 18,
                                fontWeight: "bold",
                            }}
                        >
                            {item.name}
                        </Text>

                        <Text>Origin: {item.origin}</Text>

                        <Text numberOfLines={2}>
                            {item.description}
                        </Text>
                    </View>
                </TouchableOpacity>
            )}
        />
    );
}