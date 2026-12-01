import { Image, ScrollView, Text } from "react-native";
import { useRoute } from "@react-navigation/native";

export default function CatDetailsScreen() {
    const route = useRoute();
    const { breed } = route.params;

    return (
        <ScrollView contentContainerStyle={{ padding: 20 }}>
            {breed.image?.url && (
                <Image
                    source={{ uri: breed.image.url }}
                    style={{
                        width: "100%",
                        height: 250,
                        borderRadius: 12,
                        marginBottom: 20,
                    }}
                />
            )}

            <Text style={{ fontSize: 28, fontWeight: "bold" }}>
                {breed.name}
            </Text>

            <Text style={{ marginTop: 10, fontSize: 16 }}>
                Origin: {breed.origin}
            </Text>

            <Text style={{ marginTop: 10, fontSize: 16 }}>
                Life Span: {breed.life_span} years
            </Text>

            <Text style={{ marginTop: 10, fontSize: 16 }}>
                Temperament:
            </Text>
            <Text>{breed.temperament}</Text>

            <Text
                style={{
                    marginTop: 20,
                    fontSize: 18,
                    fontWeight: "bold",
                }}
            >
                Description
            </Text>

            <Text style={{ marginTop: 10, lineHeight: 22 }}>
                {breed.description}
            </Text>
        </ScrollView>
    );
}