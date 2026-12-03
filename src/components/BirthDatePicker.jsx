import { useState } from "react";
import { Button, Platform, TextInput, View } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";

export default function BirthDatePicker({ value, onChange }) {
    const [show, setShow] = useState(false);

    const parts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    const date = parts
        ? new Date(Number(parts[1]), Number(parts[2]) - 1, Number(parts[3]))
        : new Date();

    if (Platform.OS === "web") {
        return (
            <TextInput
                accessibilityLabel="Birth date"
                value={value}
                onChangeText={onChange}
                placeholder="YYYY-MM-DD"
                style={{
                    borderWidth: 1,
                    borderRadius: 8,
                    padding: 12,
                }}
            />
        );
    }

    return (
        <View>
            <Button
                title={value || "Select birth date"}
                onPress={() => setShow(true)}
            />

            {show && (
                <DateTimePicker
                    value={date}
                    mode="date"
                    maximumDate={new Date()}
                    onChange={(_event, selected) => {
                        if (Platform.OS === "android") {
                            setShow(false);
                        }

                        if (selected) {
                            const formattedDate = [
                                selected.getFullYear(),
                                String(selected.getMonth() + 1).padStart(2, "0"),
                                String(selected.getDate()).padStart(2, "0"),
                            ].join("-");

                            onChange(formattedDate);
                        }
                    }}
                />
            )}

            {show && Platform.OS === "ios" && (
                <Button title="Done" onPress={() => setShow(false)} />
            )}
        </View>
    );
}