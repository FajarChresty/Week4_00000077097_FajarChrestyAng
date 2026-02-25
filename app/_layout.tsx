import { Stack } from "expo-router";
import { Provider as PaperProvider } from "react-native-paper";

export default function RootLayout() {
  return (
    <PaperProvider>
      <Stack screenOptions={{ 
        headerShown: false // Ini akan menghilangkan title bar di atas (termasuk tulisan Explore/Index)
      }} />
    </PaperProvider>
  );
}