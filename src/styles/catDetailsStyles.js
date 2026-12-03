import { StyleSheet } from "react-native";
import { colors, radius, spacing } from "./theme";

export const catDetailsStyles = StyleSheet.create({
    communityScreen: { flex: 1, backgroundColor: colors.background },
    communityHeader: { gap: spacing.md, marginBottom: spacing.sm },
    communityFilters: { flexDirection: "row", gap: spacing.sm },
    communityFilter: { flex: 1, minHeight: 48, alignItems: "center", justifyContent: "center", backgroundColor: colors.filter, borderRadius: radius.button, padding: spacing.sm },
    communityFilterSelected: { backgroundColor: colors.primary },
    communityFilterText: { color: colors.secondaryText, fontWeight: "600", textAlign: "center" },
    communityFilterTextSelected: { color: colors.surface },
    communitySearch: { backgroundColor: colors.surface, borderRadius: radius.button, padding: spacing.md },
    communityError: { color: colors.danger },
    communityCard: { flexDirection: "row", alignItems: "center" },
    communityMessage: { color: colors.muted },
    communityCardLink: { flex: 1, flexDirection: "row", alignItems: "center", gap: spacing.md },
    communityPhoto: { width: 92, height: 92, borderRadius: radius.button, backgroundColor: colors.placeholder },
    communityInfo: { flex: 1, gap: spacing.xs },
    content: { padding: spacing.xl, gap: 14, backgroundColor: colors.background, flexGrow: 1 },
    photo: { width: "100%", height: 260, borderRadius: radius.card, backgroundColor: colors.placeholder },
    placeholder: { alignItems: "center", justifyContent: "center" },
    name: { fontSize: 26, fontWeight: "700", color: colors.text },
    badge: { color: colors.primary, fontWeight: "600" },
    card: { backgroundColor: colors.surface, borderRadius: radius.card, padding: 18, gap: 5 },
    label: { color: colors.muted, marginTop: spacing.sm },
    value: { color: colors.text, fontSize: 16 },
});
