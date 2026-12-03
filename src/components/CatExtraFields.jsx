import { Button, StyleSheet, Text, TextInput, View } from "react-native";
import { useCatLocation } from "../hooks/useCatLocation";
import { colors, radius, spacing } from "../styles/theme";

export default function CatExtraFields(props) {
    const { pickLocation, locating, locationError } = useCatLocation();
    return (
        <View style={styles.group}>
            <TextInput
                style={styles.input}
                placeholder="Description"
                accessibilityLabel="Description"
                value={props.description}
                onChangeText={props.onDescriptionChange}
                multiline
            />
            <TextInput
                style={styles.input}
                placeholder="Origin"
                accessibilityLabel="Origin"
                value={props.origin}
                onChangeText={props.onOriginChange}
            />
            <TextInput
                style={styles.input}
                placeholder="City or region"
                accessibilityLabel="Cat location"
                value={props.location}
                onChangeText={props.onLocationChange}
            />
            <Text>
                Location is visible to other users. Only your city or region is
                selected.
            </Text>
            <Button
                title={locating ? "Finding location..." : "Use current location"}
                disabled={locating}
                onPress={() => {
                    void pickLocation().then((value) => {
                        if (value) props.onLocationChange(value);
                    });
                }}
            />
            {locationError ? (
                <Text accessibilityRole="alert" style={styles.error}>
                    {locationError}
                </Text>
            ) : null}
        </View>
    );
}

const styles = StyleSheet.create({
    group: { gap: spacing.md },
    input: {
        borderWidth: 1,
        borderColor: "#aaa",
        borderRadius: radius.input,
        padding: spacing.md,
    },
    error: { color: colors.danger },
});
