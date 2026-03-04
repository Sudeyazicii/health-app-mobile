import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { View, StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';

import { AppTheme } from '../theme';
import { LoginScreen } from '../screens/LoginScreen';
import { HomeDashboard } from '../screens/HomeDashboard';
import { EducationScreen } from '../screens/EducationScreen';
import { ForumScreen } from '../screens/ForumScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { SurveyScreen } from '../screens/SurveyScreen';
import { NutritionScreen } from '../screens/NutritionScreen';
import { SuggestionsScreen } from '../screens/SuggestionsScreen';
import { RatingsScreen } from '../screens/RatingsScreen';
import { RemindersScreen } from '../screens/RemindersScreen';
import { EducationDetailScreen } from '../screens/EducationDetailScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const MainTabs = () => {
    return (
        <View style={styles.mainContainer}>
            {/* Background for entire main app */}
            <View style={styles.background}>
                <View style={[styles.glow, { top: -50, left: -50, backgroundColor: 'rgba(0, 229, 255, 0.2)' }]} />
                <View style={[styles.glow, { bottom: 50, right: -50, backgroundColor: 'rgba(255, 107, 0, 0.15)' }]} />
            </View>

            <Tab.Navigator
                id="MainTabsNav"
                screenOptions={({ route }) => ({
                    headerShown: false,
                    tabBarStyle: {
                        position: 'absolute',
                        borderTopWidth: 0,
                        elevation: 0,
                        backgroundColor: 'transparent',
                        height: 80,
                    },
                    tabBarBackground: () => (
                        <BlurView intensity={50} tint="dark" style={StyleSheet.absoluteFill} />
                    ),
                    tabBarActiveTintColor: AppTheme.colors.vibrantOrange,
                    tabBarInactiveTintColor: AppTheme.colors.white54,
                    tabBarIcon: ({ focused, color, size }) => {
                        let iconName;
                        if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
                        else if (route.name === 'Education') iconName = focused ? 'school' : 'school-outline';
                        else if (route.name === 'Forum') iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
                        else if (route.name === 'Profile') iconName = focused ? 'person' : 'person-outline';
                        return <Ionicons name={iconName as any} size={24} color={color} />;
                    },
                })}
            >
                <Tab.Screen name="Home" component={HomeDashboard} />
                <Tab.Screen name="Education" component={EducationScreen} />
                <Tab.Screen name="Forum" component={ForumScreen} />
                <Tab.Screen name="Profile" component={ProfileScreen} />
            </Tab.Navigator>
        </View>
    );
};

export const AppNavigator = () => {
    const customTheme = {
        ...DefaultTheme,
        colors: { ...DefaultTheme.colors, background: AppTheme.colors.darkNavy },
    };

    return (
        <NavigationContainer theme={customTheme}>
            <Stack.Navigator id="RootStack" screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="MainTabs" component={MainTabs} />
                <Stack.Screen name="Survey" component={SurveyScreen} />
                <Stack.Screen name="Nutrition" component={NutritionScreen} />
                <Stack.Screen name="Suggestions" component={SuggestionsScreen} />
                <Stack.Screen name="Ratings" component={RatingsScreen} />
                <Stack.Screen name="Reminders" component={RemindersScreen} />
                <Stack.Screen name="EducationDetail" component={EducationDetailScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

const styles = StyleSheet.create({
    mainContainer: { flex: 1, backgroundColor: AppTheme.colors.darkNavy },
    background: { ...StyleSheet.absoluteFillObject },
    glow: { width: 300, height: 300, borderRadius: 150, position: 'absolute', filter: 'blur(60px)' },
});
