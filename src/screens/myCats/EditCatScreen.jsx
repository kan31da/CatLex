import { useEffect, useState } from "react";
import { View, TextInput, Button } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";

import { getCat } from "../../services/myCatsService";
import { useCats } from "../../contexts/CatsContext";

export default function EditCatScreen() {
    const route = useRoute();
    const navigation = useNavigation();

    const { editCat, removeCat } = useCats();
    const { catId } = route.params;

    const [name, setName] = useState("");
    const [birthDate, setBirthDate] = useState("");

    useEffect(() => {
        void loadCat();
    }, []);

    const loadCat = async () => {
        const cat = await getCat(catId);
        setName(cat.name);
        setBirthDate(cat.birthDate);
    };

    const save = async () => {
        await editCat(catId, {
            name,
            birthDate,
        });

        navigation.goBack();
    };

    const deleteCat = async () => {
        await removeCat(catId);
        navigation.goBack();
    };

    return (
        <View style={{ flex: 1, padding: 20, gap: 15 }}>
            <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Name"
                style={{ borderWidth: 1, padding: 10 }}
            />

            <TextInput
                value={birthDate}
                onChangeText={setBirthDate}
                placeholder="Birth Date"
                style={{ borderWidth: 1, padding: 10 }}
            />

            <Button title="Save Changes" onPress={save} />

            <Button
                title="Delete Cat"
                color="red"
                onPress={deleteCat}
            />
        </View>
    );
}