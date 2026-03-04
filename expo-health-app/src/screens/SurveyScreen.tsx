import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import Slider from '@react-native-community/slider';
import Checkbox from 'expo-checkbox';
import { Ionicons } from '@expo/vector-icons';
import { AppTheme } from '../theme';
import { GlassContainer } from '../components/GlassContainer';

export const SurveyScreen = ({ navigation }: any) => {
    const [pain, setPain] = useState(0);
    const [fatigue, setFatigue] = useState(0);
    const [fever, setFever] = useState(false);
    const [nausea, setNausea] = useState(false);

    const handleSave = () => {
        alert('Verileriniz başarıyla kaydedildi!');
        navigation.goBack();
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <View style={styles.headerRow}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginRight: 16 }}>
                    <Ionicons name="arrow-back" size={28} color="white" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Günlük Kayıt</Text>
            </View>

            <Text style={styles.sectionTitle}>Ağrı Seviyeniz (0-10)</Text>
            <GlassContainer style={styles.card}>
                <Slider
                    style={styles.slider}
                    minimumValue={0}
                    maximumValue={10}
                    step={1}
                    value={pain}
                    onValueChange={setPain}
                    minimumTrackTintColor={AppTheme.colors.vibrantOrange}
                    maximumTrackTintColor={AppTheme.colors.white24}
                />
                <View style={styles.labelRow}>
                    <Text style={styles.labelText}>Yok (0)</Text>
                    <Text style={[styles.labelText, { fontWeight: 'bold', color: 'white', fontSize: 18 }]}>{pain}</Text>
                    <Text style={styles.labelText}>Şiddetli (10)</Text>
                </View>
            </GlassContainer>

            <Text style={styles.sectionTitle}>Yorgunluk Seviyeniz (0-10)</Text>
            <GlassContainer style={styles.card}>
                <Slider
                    style={styles.slider}
                    minimumValue={0}
                    maximumValue={10}
                    step={1}
                    value={fatigue}
                    onValueChange={setFatigue}
                    minimumTrackTintColor={AppTheme.colors.electricBlue}
                    maximumTrackTintColor={AppTheme.colors.white24}
                />
                <View style={styles.labelRow}>
                    <Text style={styles.labelText}>Enerjik (0)</Text>
                    <Text style={[styles.labelText, { fontWeight: 'bold', color: 'white', fontSize: 18 }]}>{fatigue}</Text>
                    <Text style={styles.labelText}>Tükenmiş (10)</Text>
                </View>
            </GlassContainer>

            <Text style={styles.sectionTitle}>Belirtiler</Text>
            <GlassContainer style={styles.card}>
                <TouchableOpacity style={styles.checkboxRow} onPress={() => setFever(!fever)}>
                    <Checkbox value={fever} onValueChange={setFever} color={fever ? AppTheme.colors.vibrantOrange : undefined} />
                    <Text style={styles.checkboxLabel}>Ateş / Titreme</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.checkboxRow} onPress={() => setNausea(!nausea)}>
                    <Checkbox value={nausea} onValueChange={setNausea} color={nausea ? AppTheme.colors.vibrantOrange : undefined} />
                    <Text style={styles.checkboxLabel}>Mide Bulantısı</Text>
                </TouchableOpacity>
            </GlassContainer>

            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
                <Text style={styles.saveBtnText}>Kaydet ve Bitir</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: AppTheme.colors.darkNavy }, // Since pushed over Top context
    content: { padding: 24, paddingTop: 60, paddingBottom: 100 },
    headerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 32 },
    headerTitle: { fontSize: 24, fontWeight: 'bold', color: 'white' },
    sectionTitle: { fontSize: 18, fontWeight: 'bold', color: 'white', marginBottom: 16, marginTop: 16 },
    card: { padding: 20 },
    slider: { width: '100%', height: 40 },
    labelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    labelText: { color: AppTheme.colors.white70, fontSize: 14 },
    checkboxRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 12 },
    checkboxLabel: { color: 'white', fontSize: 16, marginLeft: 12 },
    saveBtn: {
        backgroundColor: AppTheme.colors.electricBlue,
        height: 56, borderRadius: 16,
        justifyContent: 'center', alignItems: 'center',
        marginTop: 40
    },
    saveBtnText: { color: AppTheme.colors.darkNavy, fontSize: 18, fontWeight: 'bold' }
});
