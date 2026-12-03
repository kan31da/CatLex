export const colors = {
    primary: "#6d5ce7",
    background: "#f7f6fb",
    surface: "#ffffff",
    text: "#252239",
    muted: "#767389",
    secondaryText: "#514c68",
    placeholder: "#eeecf8",
    filter: "#eae8f5",
    placeholderIcon: "#a49acb",
    border: "#d8d7e3",
    danger: "#b42318",
    favorite: "#e35b83",
};
export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24 };
export const radius = { input: 8, button: 12, card: 18 };

export const sharedStyles = {
    input: { borderWidth: 1, borderColor: colors.border, borderRadius: radius.input, padding: spacing.md },
    error: { color: colors.danger },
    centered: { flex: 1, justifyContent: "center", alignItems: "center" },
};
