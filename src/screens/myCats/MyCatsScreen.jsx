import React, { useCallback } from "react";
import { View, Text, FlatList, Button, TouchableOpacity, } from "react-native";
import { useFocusEffect, useNavigation } from "@react-navigation/native";

import { useCats } from "../../contexts/CatsContext";

export default function MyCatsScreen() {
    const navigation = useNavigation();
    const { cats, loadCats } = useCats();

    useFocusEffect(
        useCallback(() => {
            loadCats();
        }, [loadCats])
    );

    return (
        <View style={{ flex: 1 }}>
            <Button
                title="Add Cat"
                onPress={() => navigation.navigate("AddCat")}
            />

            <FlatList
                data={cats}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        onPress={() =>
                            navigation.navigate("EditCat", {
                                catId: item.id,
                            })
                        }
                    >
                        <View
                            style={{
                                padding: 16,
                                borderBottomWidth: 1,
                            }}
                        >
                            <Text style={{ fontWeight: "bold" }}>
                                {item.name}
                            </Text>

                            <Text>{item.birthDate}</Text>

                            <Text>
                                Indoor: {item.isIndoor ? "Yes" : "No"}
                            </Text>
                        </View>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}