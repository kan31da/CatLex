import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

import RootNavigator from "./navigation/RootNavigator";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { CatsProvider } from "./contexts/CatsContext";

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <AuthenticatedApp />
      </AuthProvider>
    </SafeAreaProvider>
  );
}

function AuthenticatedApp() {
  const { user } = useAuth();

  return (
    <CatsProvider key={user?.uid ?? "signed-out"}>
      <NavigationContainer>
        <StatusBar style="auto" />
        <RootNavigator />
      </NavigationContainer>
    </CatsProvider>
  );
}