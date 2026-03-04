import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppNavigator } from './src/navigation/AppNavigator';
import { UserProvider } from './src/UserContext';
import { HealthProvider } from './src/HealthContext';

export default function App() {
    return (
        <UserProvider>
            <HealthProvider>
                <SafeAreaProvider>
                    <View style={styles.container}>
                        <StatusBar style="light" />
                        <AppNavigator />
                    </View>
                </SafeAreaProvider>
            </HealthProvider>
        </UserProvider>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0D1117',
    },
});
