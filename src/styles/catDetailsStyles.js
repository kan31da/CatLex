import { StyleSheet } from "react-native";
import { colors, radius, spacing } from "./theme";

export const catDetailsStyles = StyleSheet.create({
    content: { padding: spacing.xl, gap: 14, backgroundColor: colors.background, flexGrow: 1 },
    photo: { width: "100%", height: 260, borderRadius: radius.card, backgroundColor: colors.placeholder },
    placeholder: { alignItems: "center", justifyContent: "center" },
    name: { fontSize: 26, fontWeight: "700", color: colors.text },
    badge: { color: colors.primary, fontWeight: "600" },
    card: { backgroundColor: colors.surface, borderRadius: radius.card, padding: 18, gap: 5 },
    label: { color: colors.muted, marginTop: spacing.sm },
    value: { color: colors.text, fontSize: 16 },
});