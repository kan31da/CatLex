import { useCallback, useState } from "react";
import { FlatList, Image, Pressable, Text, View } from "react-native";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { useCats } from "../../contexts/CatsContext";

export default function MyCatsScreen() {
    const navigation = useNavigation();
    const { cats, loadCats } = useCats();
    const [error, setError] = useState("");

    useFocusEffect(
        useCallback(() => {
            let active = true;

            void loadCats()
                .then(() => {
                    if (active) setError("");
                })
                .catch(() => {
                    if (active) {
                        setError("Could not load your cats. Please try again.");
                    }
                });

            return () => {
                active = false;
            };
        }, [loadCats])
    );

    return (
        <View style={{ flex: 1, backgroundColor: "#f7f6fb" }}>
            <FlatList
                data={cats}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{
                    padding: 20,
                    gap: 12,
                    flexGrow: 1,
                }}
                ListHeaderComponent={
                    <View
                        style={{
                            flexDirection: "row",
                            alignItems: "center",
                            justifyContent: "space-between",
                            marginBottom: 12,
                        }}
                    >
                        <View>
                            <Text
                                style={{
                                    fontSize: 25,
                                    fontWeight: "700",
                                    color: "#252239",
                                }}
                            >
                                My cats
                            </Text>
                            <Text style={{ color: "#767389", marginTop: 4 }}>
                                Your feline family
                            </Text>
                        </View>

                        <Pressable
                            accessibilityRole="button"
                            onPress={() => navigation.navigate("AddCat")}
                            style={{
                                backgroundColor: "#6d5ce7",
                                borderRadius: 14,
                                paddingHorizontal: 16,
                                paddingVertical: 12,
                            }}
                        >
                            <Text style={{ color: "white", fontWeight: "700" }}>
                                + Add cat
                            </Text>
                        </Pressable>
                    </View>
                }
                ListEmptyComponent={
                    <Text
                        style={{
                            color: "#767389",
                            textAlign: "center",
                            marginTop: 40,
                        }}
                    >
                        {error || "No cats yet. Add your first cat to get started."}
                    </Text>
                }
                renderItem={({ item }) => (
                    <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={`View ${item.name}`}
                        onPress={() =>
                            navigation.navigate("CatDetails", { catId: item.id })
                        }
                        style={{
                            backgroundColor: "white",
                            borderRadius: 18,
                            padding: 12,
                            flexDirection: "row",
                            alignItems: "center",
                            gap: 15,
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

                        <View style={{ flex: 1, gap: 5 }}>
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
                            <Text
                                style={{
                                    color: "#6d5ce7",
                                    fontWeight: "600",
                                }}
                            >
                                {item.isIndoor ? "Indoor cat" : "Outdoor cat"}
                            </Text>
                        </View>

                        <Ionicons
                            name="chevron-forward"
                            size={20}
                            color="#aaa6b9"
                        />
                    </Pressable>
                )}
            />
        </View>
    );
}