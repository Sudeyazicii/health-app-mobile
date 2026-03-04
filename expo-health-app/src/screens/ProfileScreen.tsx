import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Switch, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Slider from '@react-native-community/slider';
import { AppTheme } from '../theme';
import { GlassContainer } from '../components/GlassContainer';
import { useUser } from '../UserContext';

export const ProfileScreen = ({ navigation }: any) => {
    const { name, email, logout } = useUser();
    const [bio, setBio] = useState('');
    const [fontSize, setFontSize] = useState(16);
    const [isDarkMode, setIsDarkMode] = useState(true);

    const handleLogout = () => {
        logout();
        navigation.replace('Login');
    };

    const saveBio = () => {
        Alert.alert("Başarılı", "Kişisel bilgileriniz kaydedildi.");
    };

    return (
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
            <ScrollView style={styles.container} contentContainerStyle={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Profil & Ayarlar</Text>
                </View>

                <View style={styles.avatarSection}>
                    <View style={styles.avatarWrapper}>
                        <View style={styles.avatar}>
                            <Ionicons name="person" size={60} color="white" />
                        </View>
                        <View style={styles.editBadge}>
                            <Ionicons name="camera" size={16} color="white" />
                        </View>
                    </View>
                    <Text style={[styles.userName, { fontSize: fontSize + 8 }]}>{name || 'Kullanıcı'}</Text>
                    <Text style={[styles.userEmail, { fontSize: fontSize - 2 }]}>{email}</Text>

                    <TouchableOpacity style={styles.editProfileBtn}>
                        <Text style={styles.editProfileText}>BİLGİLERİ GÜNCELLE</Text>
                    </TouchableOpacity>
                </View>

                {/* BIO SECTION */}
                <GlassContainer style={styles.settingsCard}>
                    <Text style={styles.sectionTitle}>Kendinle İlgili Bir Şeyler Yaz</Text>
                    <TextInput
                        style={styles.bioInput}
                        multiline
                        numberOfLines={4}
                        placeholder="Buraya biyografinizi yazın..."
                        placeholderTextColor={AppTheme.colors.white54}
                        value={bio}
                        onChangeText={setBio}
                    />
                    <TouchableOpacity style={styles.saveBtn} onPress={saveBio}>
                        <Text style={styles.saveBtnText}>KAYDET</Text>
                    </TouchableOpacity>
                </GlassContainer>

                {/* APP SETTINGS */}
                <GlassContainer style={styles.settingsCard}>
                    <Text style={styles.sectionTitle}>Uygulama Ayarları</Text>

                    <View style={styles.settingRow}>
                        <Text style={[styles.settingLabel, { marginTop: 10 }]}>Yazı Boyutu</Text>
                        <Slider
                            style={{ width: '100%', height: 40 }}
                            minimumValue={12}
                            maximumValue={24}
                            step={2}
                            value={fontSize}
                            onValueChange={setFontSize}
                            minimumTrackTintColor={AppTheme.colors.electricBlue}
                            maximumTrackTintColor={AppTheme.colors.white24}
                            thumbTintColor={AppTheme.colors.electricBlue}
                        />
                    </View>

                    <View style={[styles.settingRow, { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20 }]}>
                        <Text style={styles.settingLabel}>Gece Modunu Etkinleştir</Text>
                        <Switch
                            trackColor={{ false: '#767577', true: AppTheme.colors.vibrantOrange }}
                            thumbColor={isDarkMode ? '#ffffff' : '#f4f3f4'}
                            onValueChange={() => setIsDarkMode(!isDarkMode)}
                            value={isDarkMode}
                        />
                    </View>
                </GlassContainer>

                <GlassContainer style={[styles.settingsCard, { padding: 16 }]}>
                    <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
                        <Ionicons name="log-out-outline" size={24} color="#ef4444" />
                        <Text style={styles.logoutText}>Çıkış Yap</Text>
                    </TouchableOpacity>
                </GlassContainer>

            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: 'transparent' },
    content: { padding: 24, paddingTop: 60, paddingBottom: 100 },
    header: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 30 },
    headerTitle: { fontSize: 24, fontWeight: 'bold', color: 'white' },
    avatarSection: { alignItems: 'center', marginBottom: 30 },
    avatarWrapper: { position: 'relative', marginBottom: 16 },
    avatar: {
        width: 120, height: 120, borderRadius: 60,
        backgroundColor: '#64748b',
        justifyContent: 'center', alignItems: 'center',
        borderWidth: 3, borderColor: AppTheme.colors.vibrantOrange,
        shadowColor: AppTheme.colors.vibrantOrange, shadowOpacity: 0.6, shadowRadius: 20
    },
    editBadge: {
        position: 'absolute', bottom: 4, right: 4,
        backgroundColor: AppTheme.colors.electricBlue,
        width: 32, height: 32, borderRadius: 16,
        justifyContent: 'center', alignItems: 'center'
    },
    userName: { fontWeight: 'bold', color: 'white', marginBottom: 4 },
    userEmail: { color: AppTheme.colors.white70, marginBottom: 16 },
    editProfileBtn: {
        paddingHorizontal: 20, paddingVertical: 8,
        backgroundColor: 'rgba(255, 107, 0, 0.2)',
        borderRadius: 20, borderWidth: 1, borderColor: AppTheme.colors.vibrantOrange
    },
    editProfileText: { color: AppTheme.colors.vibrantOrange, fontWeight: 'bold', fontSize: 12 },

    settingsCard: { padding: 20, marginBottom: 20 },
    sectionTitle: { fontSize: 16, fontWeight: 'bold', color: 'white', marginBottom: 16 },
    bioInput: {
        height: 100,
        backgroundColor: 'rgba(0,0,0,0.3)',
        borderRadius: 12,
        padding: 16,
        color: 'white',
        textAlignVertical: 'top',
        borderWidth: 1,
        borderColor: AppTheme.colors.white24,
        marginBottom: 16
    },
    saveBtn: {
        backgroundColor: AppTheme.colors.vibrantOrange,
        height: 44,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center'
    },
    saveBtnText: { color: 'white', fontWeight: 'bold' },

    settingRow: { width: '100%' },
    settingLabel: { color: 'white', fontSize: 15, fontWeight: '600', marginBottom: 8 },

    logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
    logoutText: { color: '#ef4444', fontSize: 16, marginLeft: 12, fontWeight: 'bold' }
});
