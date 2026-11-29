
import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";

import RootNavigator from "./navigation/RootNavigator";
import { AuthProvider } from "./contexts/AuthContext";

export default function App() {
  return (

    <AuthProvider>
      <NavigationContainer>

        <StatusBar style="auto" />
        <RootNavigator />
        
      </NavigationContainer>
    </AuthProvider>

  );
}