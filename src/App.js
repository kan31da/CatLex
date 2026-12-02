
import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";

import RootNavigator from "./navigation/RootNavigator";
import { AuthProvider } from "./contexts/AuthContext";
import { CatsProvider } from "./contexts/CatsContext";

export default function App() {
  return (

    <AuthProvider>
      <CatsProvider>
        <NavigationContainer>

          <StatusBar style="auto" />
          <RootNavigator />

        </NavigationContainer>
      </CatsProvider>
    </AuthProvider>

  );
}