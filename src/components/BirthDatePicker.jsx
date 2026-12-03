import { DateTimePickerAndroid } from "@react-native-community/datetimepicker";
import { Pressable, StyleSheet, Text } from "react-native";
import { colors, radius, spacing } from "../styles/theme";

function parseDate(value) {
    const parts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);

    if (!parts) {
        return null;
    }

    const year = Number(parts[1]);
    const month = Number(parts[2]) - 1;
    const day = Number(parts[3]);
    const date = new Date(year, month, day);
    return date.getFullYear() === year &&
        date.getMonth() === month &&
        date.getDate() === day
        ? date
        : null;
}

function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

export default function BirthDatePicker({ value, onChange }) {
    const openPicker = () => {
        const today = new Date();
        const selected = parseDate(value);
        DateTimePickerAndroid.open({
            value: selected && selected <= today ? selected : today,
            mode: "date",
            maximumDate: today,
            onValueChange: (_event, date) => onChange(formatDate(date)),
        });
    };
    return (
        <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Birth date, ${value || "not selected"}`}
            onPress={openPicker}
            style={styles.button}
        >
            <Text style={styles.label}>Birth date</Text>
            <Text style={styles.value}>{value || "Select a date"}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        borderWidth: 1,
        borderColor: "#aaa",
        borderRadius: radius.input,
        padding: spacing.md,
        gap: spacing.xs,
    },
    label: { color: colors.secondaryText, fontSize: 12 },
    value: { color: colors.text, fontSize: 16 },
});
