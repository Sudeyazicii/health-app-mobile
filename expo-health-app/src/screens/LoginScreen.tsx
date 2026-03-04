import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, Alert, ScrollView } from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { AppTheme } from '../theme';
import { GlassContainer } from '../components/GlassContainer';
import { useUser } from '../UserContext';

export const LoginScreen = ({ navigation }: any) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useUser();

    const handleLogin = () => {
        if (!email.includes('@')) {
            alert('Lütfen geçerli bir e-posta girin.');
            return;
        }
        login(email);
        navigation.replace('MainTabs');
    };

    return (
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
            <View style={styles.background}>
                <View style={[styles.glow, { top: 100, left: -50, backgroundColor: 'rgba(0, 229, 255, 0.3)' }]} />
                <View style={[styles.glow, { bottom: -50, right: -50, backgroundColor: 'rgba(255, 107, 0, 0.2)' }]} />
            </View>

            <BlurView intensity={80} tint="dark" style={StyleSheet.absoluteFillObject} />

            <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
                <View style={styles.logoContainer}>
                    <Ionicons name="heart-circle" size={100} color={AppTheme.colors.vibrantOrange} />
                </View>

                <Text style={styles.title}>Health Tracker</Text>
                <Text style={styles.subtitle}>Lütfen giriş yapın</Text>

                <GlassContainer style={styles.formContainer}>
                    <View style={styles.inputGroup}>
                        <Ionicons name="mail-outline" size={20} color={AppTheme.colors.electricBlue} style={styles.icon} />
                        <TextInput
                            style={styles.input}
                            placeholder="E-posta"
                            placeholderTextColor={AppTheme.colors.white54}
                            value={email}
                            onChangeText={setEmail}
                            autoCapitalize="none"
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Ionicons name="lock-closed-outline" size={20} color={AppTheme.colors.electricBlue} style={styles.icon} />
                        <TextInput
                            style={styles.input}
                            placeholder="Şifre"
                            placeholderTextColor={AppTheme.colors.white54}
                            secureTextEntry
                            value={password}
                            onChangeText={setPassword}
                        />
                    </View>

                    <TouchableOpacity style={styles.button} onPress={handleLogin} activeOpacity={0.8}>
                        <Text style={styles.buttonText}>Giriş Yap</Text>
                    </TouchableOpacity>
                </GlassContainer>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: AppTheme.colors.darkNavy },
    background: { ...StyleSheet.absoluteFillObject },
    glow: { width: 250, height: 250, borderRadius: 125, position: 'absolute', filter: 'blur(50px)' },
    scrollContent: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 24, paddingBottom: 60 },
    logoContainer: {
        shadowColor: AppTheme.colors.vibrantOrange,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 30,
        marginBottom: 20
    },
    title: { fontSize: 32, fontWeight: 'bold', color: AppTheme.colors.frostedWhite, marginBottom: 8 },
    subtitle: { fontSize: 16, color: AppTheme.colors.white70, marginBottom: 40 },
    formContainer: { width: '100%', paddingVertical: 24 },
    inputGroup: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: AppTheme.colors.white24, marginBottom: 20, paddingBottom: 8 },
    icon: { marginRight: 12 },
    input: { flex: 1, color: AppTheme.colors.frostedWhite, fontSize: 16, height: 40 },
    button: { backgroundColor: AppTheme.colors.vibrantOrange, borderRadius: 16, height: 50, justifyContent: 'center', alignItems: 'center', marginTop: 12 },
    buttonText: { color: 'white', fontSize: 18, fontWeight: 'bold' }
});
