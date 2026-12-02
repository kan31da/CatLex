import { ScrollView, Text, Image } from "react-native";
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
                    resizeMode="cover"
                />
            )}

            <Text
                style={{
                    fontSize: 28,
                    fontWeight: "bold",
                    marginBottom: 10,
                }}
            >
                {breed.name}
            </Text>

            <Text style={{ marginBottom: 8, fontSize: 16 }}>
                🌍 Origin: {breed.origin}
            </Text>

            <Text style={{ marginBottom: 8, fontSize: 16 }}>
                ⌛ Life Span: {breed.life_span} years
            </Text>

            {breed.weight?.metric && (
                <Text style={{ marginBottom: 8, fontSize: 16 }}>
                    ⚖️ Weight: {breed.weight.metric} kg
                </Text>
            )}

            <Text
                style={{
                    fontSize: 18,
                    fontWeight: "bold",
                    marginTop: 20,
                    marginBottom: 10,
                }}
            >
                Temperament
            </Text>

            <Text style={{ lineHeight: 22 }}>{breed.temperament}</Text>

            <Text
                style={{
                    fontSize: 18,
                    fontWeight: "bold",
                    marginTop: 20,
                    marginBottom: 10,
                }}
            >
                Description
            </Text>

            <Text style={{ lineHeight: 24 }}>{breed.description}</Text>
        </ScrollView>
    );
}