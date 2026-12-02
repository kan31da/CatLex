import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";

import RootNavigator from "./navigation/RootNavigator";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { CatsProvider } from "./contexts/CatsContext";

export default function App() {
  return (
    <AuthProvider>
      <AuthenticatedApp />
    </AuthProvider>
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