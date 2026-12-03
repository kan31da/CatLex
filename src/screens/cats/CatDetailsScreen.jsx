import { catDetailsStyles as styles } from "../../styles/catDetailsStyles";
import { ScrollView, Text, Image, } from "react-native";
import { useRoute } from "@react-navigation/native";

export default function CatDetailsScreen() {
    const route = useRoute();
    const { breed } = route.params;
    
    return (<ScrollView contentContainerStyle={styles.content}>
        {breed.image?.url && (<Image source={{
            uri: breed.image.url,
        }} style={styles.photo} resizeMode="cover" />)}

        <Text style={styles.name}>
            {breed.name}
        </Text>

        <Text style={styles.value}>
            🌍 Origin: {breed.origin}
        </Text>

        <Text style={styles.value}>
            ⌛ Life Span: {breed.life_span} years
        </Text>

        {breed.weight?.metric && (<Text style={styles.value}>
            ⚖️ Weight: {breed.weight.metric} kg
        </Text>)}

        <Text style={{
            fontSize: 18,
            fontWeight: "bold",
            marginTop: 20,
            marginBottom: 10,
        }}>
            Temperament
        </Text>

        <Text style={{
            lineHeight: 22,
        }}>
            {breed.temperament}
        </Text>

        <Text style={{
            fontSize: 18,
            fontWeight: "bold",
            marginTop: 20,
            marginBottom: 10,
        }}>
            Description
        </Text>

        <Text style={{
            lineHeight: 24,
        }}>
            {breed.description}
        </Text>
    </ScrollView>);
}
