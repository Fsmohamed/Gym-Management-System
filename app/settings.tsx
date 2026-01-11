// app/(tabs)/settings.tsx
import { Link } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SettingsScreen() {
  return (
    <View style={styles.container}>
      <Text>Settings Screen</Text>
      <Link href="/about" style={{ marginTop: 20, color: 'blue' }}>
        About</Link>
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        color: '#fff',
        backgroundColor: 'white', // Fixed property name
    },
});