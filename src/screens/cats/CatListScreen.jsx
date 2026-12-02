import { useNavigation } from "@react-navigation/native";
import { ActivityIndicator, FlatList, Image, Text, TextInput, TouchableOpacity, View, } from "react-native";
import { useEffect, useState } from "react";

import { getBreeds } from "../../api/catApi";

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

    const filteredCats = cats.filter((cat) =>
        cat.name.toLowerCase().includes(search.toLowerCase())
    );

    const loadCats = async () => {
        try {
            const data = await getBreeds();
            shuffle(data);//TODO TODO TODO remove
            setCats(data);
        } catch (error) {
            console.error("Cat API Error:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let active = true;

        getBreeds()
            .then((data) => {
                if (active) setCats(data);
            })
            .catch((error) => console.error("Cat API Error:", error))
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, []);

    const refreshCats = async () => {
        setRefreshing(true);
        await loadCats();
        setRefreshing(false);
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
            refreshing={refreshing}
            onRefresh={refreshCats}
            keyExtractor={(item) => item.id}
            ListHeaderComponent={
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
            }
            renderItem={({ item }) => (
                <TouchableOpacity
                    onPress={() =>
                        navigation.navigate("CatDetails", { breed: item })
                    }
                >
                    <View
                        style={{
                            padding: 16,
                            borderBottomWidth: 1,
                            borderBottomColor: "#ddd",
                        }}
                    >
                        {item.image?.url ? (
                            <Image
                                source={{ uri: item.image.url }}
                                style={{
                                    width: 100,
                                    height: 100,
                                    borderRadius: 10,
                                    marginBottom: 10,
                                }}
                            />
                        ) : null}

                        <Text style={{ fontSize: 18, fontWeight: "bold" }}>
                            {item.name}
                        </Text>

                        <Text>Origin: {item.origin}</Text>

                        <Text numberOfLines={2}>{item.description}</Text>
                    </View>
                </TouchableOpacity>
            )}
        />
    );
}