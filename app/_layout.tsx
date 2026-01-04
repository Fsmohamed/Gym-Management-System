// app/_layout.tsx
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

export default function RootLayout() {
  return (
    <>
      <Stack
        screenOptions={{
          // These options enable the default header
          headerShown: true,
          headerStyle: {
            backgroundColor: '#ffffff',
          },
          headerTintColor: '#000000',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          // Content area styling
          contentStyle: {
            backgroundColor: '#F8FAFC',
          },
        }}
      >
        {/* Index/Dashboard - Will show "Index" as title */}
        <Stack.Screen 
          name="index" 
          options={{
            title: 'Dashboard', // Custom title
          }} 
        />
        
        {/* Settings - Will show "Settings" as title */}
        <Stack.Screen name="settings" />
        
        {/* Explore - Will show "Explore" as title */}
        <Stack.Screen name="explore" />
        
        {/* About - Will show "About" as title */}
        <Stack.Screen name="about" />
        
        {/* Modal - Will show as modal overlay */}
        <Stack.Screen 
          name="modal" 
          options={{
            presentation: 'modal',
            title: 'Modal',
          }} 
        />
      </Stack>
      <StatusBar style="auto" />
    </>
  );
}