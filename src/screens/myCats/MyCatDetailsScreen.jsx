import { Ionicons } from "@expo/vector-icons";
import { Button, Image, ScrollView, StyleSheet, Text, View, } from "react-native";
import { useCats } from "../../contexts/CatsContext";

export default function MyCatDetailsScreen({ route, navigation }) {
    const { cats } = useCats();
    const cat = cats.find((item) => item.id === route.params.catId);

    if (!cat) {
        return (
            <View style={styles.empty}>
                <Text>This cat is no longer available.</Text>
                <Button
                    title="Back to My Cats"
                    onPress={() => navigation.popTo("MyCats")}
                />
            </View>
        );
    }

    return (
        <ScrollView contentContainerStyle={styles.content}>
            {cat.photoUrl ? (
                <Image
                    source={{ uri: cat.photoUrl }}
                    style={styles.photo}
                />
            ) : (
                <View style={[styles.photo, styles.placeholder]}>
                    <Ionicons name="paw" size={64} color="#a49acb" />
                </View>
            )}

            <Text style={styles.name}>{cat.name}</Text>
            <Text style={styles.badge}>
                {cat.isIndoor ? "Indoor cat" : "Outdoor cat"}
            </Text>

            <View style={styles.card}>
                <Text style={styles.label}>Birth date</Text>
                <Text style={styles.value}>
                    {cat.birthDate || "Not provided"}
                </Text>

                <Text style={styles.label}>Origin</Text>
                <Text style={styles.value}>
                    {cat.origin || "Not provided"}
                </Text>

                <Text style={styles.label}>Location</Text>
                <Text style={styles.value}>
                    {cat.location || "Not provided"}
                </Text>

                <Text style={styles.label}>Description</Text>
                <Text style={styles.value}>
                    {cat.description || "No description yet."}
                </Text>
            </View>

            <Button
                title="Edit cat"
                onPress={() =>
                    navigation.navigate("EditCat", { catId: cat.id })
                }
            />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    content: {
        padding: 20,
        gap: 14,
        backgroundColor: "#f7f6fb",
        flexGrow: 1,
    },
    empty: {
        flex: 1,
        padding: 20,
        justifyContent: "center",
        gap: 16,
    },
    photo: {
        width: "100%",
        height: 260,
        borderRadius: 18,
        backgroundColor: "#eeecf8",
    },
    placeholder: {
        alignItems: "center",
        justifyContent: "center",
    },
    name: {
        fontSize: 26,
        fontWeight: "700",
        color: "#252239",
    },
    badge: {
        color: "#6d5ce7",
        fontWeight: "600",
    },
    card: {
        backgroundColor: "white",
        borderRadius: 18,
        padding: 18,
        gap: 5,
    },
    label: {
        color: "#767389",
        marginTop: 8,
    },
    value: {
        color: "#252239",
        fontSize: 16,
    },
});