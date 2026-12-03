import { sharedStyles } from "../styles/theme";
import { ActivityIndicator, View, } from "react-native";

export default function LoadingScreen() {
    return (<View style={sharedStyles.centered}>
        <ActivityIndicator size="large" />
    </View>);
}
