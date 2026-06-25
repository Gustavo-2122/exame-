import { DarkTheme, DefaultTheme, ThemeProvider, } from 'expo-router';
import { Stack } from 'expo-router';
import { StatusBar, useColorScheme } from 'react-native';


export default function TabLayout() {
  const colorScheme = useColorScheme();
  return (
    <ThemeProvider value={DefaultTheme}>
      <Stack>

        <Stack.Screen name="index" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
    
    </ThemeProvider>
  );
}
