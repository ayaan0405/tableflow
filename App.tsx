import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { MockDataProvider } from './src/context/MockDataContext';
import { ThemeProvider } from './src/theme/theme';
import { AppNavigator } from './src/navigation/AppNavigator';
import { useFonts, Lato_400Regular } from '@expo-google-fonts/lato';
import { PlayfairDisplay_700Bold } from '@expo-google-fonts/playfair-display';
import { View, Text } from 'react-native';

export default function App() {
  const [fontsLoaded] = useFonts({
    Lato_400Regular,
    PlayfairDisplay_700Bold,
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#faf8f5' }}>
        <Text>Loading TableFlow...</Text>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <MockDataProvider>
          <AppNavigator />
          <StatusBar style="auto" />
        </MockDataProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
