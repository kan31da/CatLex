import { catDetailsStyles } from "../../styles/catDetailsStyles";
import { colors, spacing } from "../../styles/theme";
import { useState } from "react";
import { Button, Text, View } from "react-native";
import { useAuth } from "../../contexts/AuthContext";

export default function ProfileScreen() {
    const { user, signOut } = useAuth();
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    
    const handleSignOut = async () => {
        setBusy(true);
        setError("");
        try {
            await signOut();
        } catch {
            setError("Could not sign out. Please try again.");
        } finally {
            setBusy(false);
        }
    };

    return (
        <View
            style={{
                flex: 1,
                padding: spacing.xxl,
                backgroundColor: colors.background,
                gap: spacing.lg,
            }}
        >
            <Text style={catDetailsStyles.name}>Your account</Text>
            <View style={catDetailsStyles.card}>
                <Text style={{ color: colors.muted }}>Signed in as</Text>
                <Text style={{ fontSize: 17, fontWeight: "600", color: colors.text }}>
                    {user?.email || "Email unavailable"}
                </Text>
            </View>
            <Text style={{ color: colors.secondaryText }}>
                Manage your cats in My Cats and find your saved cats in Favorites.
            </Text>
            {error ? (
                <Text accessibilityRole="alert" style={{ color: colors.danger }}>
                    {error}
                </Text>
            ) : null}
            <Button
                title={busy ? "Signing out..." : "Sign out"}
                disabled={busy}
                onPress={() => void handleSignOut()}
            />
        </View>
    );
}
