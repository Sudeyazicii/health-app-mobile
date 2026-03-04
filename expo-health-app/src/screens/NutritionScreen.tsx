import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppTheme } from '../theme';
import { GlassContainer } from '../components/GlassContainer';
import { useHealth } from '../HealthContext';

export const NutritionScreen = ({ navigation }: any) => {
    const {
        waterLevel, setWaterLevel,
        calories, setCalories,
        walkingMins, setWalkingMins,
        weightsMins, setWeightsMins
    } = useHealth();

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginRight: 16 }}>
                    <Ionicons name="arrow-back" size={28} color="white" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Beslenme & Egzersiz</Text>
            </View>

            <Text style={styles.sectionTitle}>Su Tüketimi (Bardak)</Text>
            <GlassContainer style={styles.card}>
                <View style={styles.waterRow}>
                    <TouchableOpacity onPress={() => setWaterLevel(Math.max(0, waterLevel - 1))} style={styles.waterBtn}>
                        <Ionicons name="remove" size={24} color="white" />
                    </TouchableOpacity>

                    <View style={styles.waterDisplay}>
                        <Ionicons name="water" size={40} color={AppTheme.colors.electricBlue} />
                        <Text style={styles.waterText}>{waterLevel} / 12</Text>
                    </View>

                    <TouchableOpacity onPress={() => setWaterLevel(waterLevel + 1)} style={styles.waterBtn}>
                        <Ionicons name="add" size={24} color="white" />
                    </TouchableOpacity>
                </View>
            </GlassContainer>

            <Text style={styles.sectionTitle}>Günlük Kalori Hedefi</Text>
            <GlassContainer style={styles.card}>
                <View style={styles.inputGroup}>
                    <Ionicons name="restaurant-outline" size={20} color={AppTheme.colors.vibrantOrange} style={styles.icon} />
                    <TextInput
                        style={styles.input}
                        placeholder="Örn: 2000"
                        placeholderTextColor={AppTheme.colors.white54}
                        value={calories.toString()}
                        onChangeText={(t) => setCalories(Number(t) || 0)}
                        keyboardType="numeric"
                    />
                    <Text style={{ color: 'white', fontWeight: 'bold' }}>kcal</Text>
                </View>
            </GlassContainer>

            <Text style={styles.sectionTitle}>Egzersiz Süresi</Text>

            <GlassContainer style={{ ...styles.card as any, marginBottom: 12 }}>
                <View style={styles.exerciseEditRow}>
                    <View style={styles.exerciseIconGroup}>
                        <Ionicons name="walk" size={24} color={AppTheme.colors.white70} />
                        <Text style={styles.exerciseText}>Yürüyüş</Text>
                    </View>
                    <View style={styles.minuteControls}>
                        <TouchableOpacity onPress={() => setWalkingMins(Math.max(0, walkingMins - 5))} style={styles.minBtn}><Ionicons name="remove" size={18} color="white" /></TouchableOpacity>
                        <Text style={styles.minText}>{walkingMins} dk</Text>
                        <TouchableOpacity onPress={() => setWalkingMins(walkingMins + 5)} style={styles.minBtn}><Ionicons name="add" size={18} color="white" /></TouchableOpacity>
                    </View>
                </View>
            </GlassContainer>

            <GlassContainer style={styles.card}>
                <View style={styles.exerciseEditRow}>
                    <View style={styles.exerciseIconGroup}>
                        <Ionicons name="barbell" size={24} color={AppTheme.colors.electricBlue} />
                        <Text style={styles.exerciseText}>Ağırlık</Text>
                    </View>
                    <View style={styles.minuteControls}>
                        <TouchableOpacity onPress={() => setWeightsMins(Math.max(0, weightsMins - 5))} style={styles.minBtn}><Ionicons name="remove" size={18} color="white" /></TouchableOpacity>
                        <Text style={styles.minText}>{weightsMins} dk</Text>
                        <TouchableOpacity onPress={() => setWeightsMins(weightsMins + 5)} style={styles.minBtn}><Ionicons name="add" size={18} color="white" /></TouchableOpacity>
                    </View>
                </View>
            </GlassContainer>

            <TouchableOpacity style={styles.saveBtn} onPress={() => { alert('Kaydedildi!'); navigation.goBack(); }}>
                <Text style={styles.saveBtnText}>Değişiklikleri Kaydet</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: AppTheme.colors.darkNavy },
    content: { padding: 24, paddingTop: 60, paddingBottom: 100 },
    header: { flexDirection: 'row', alignItems: 'center', marginBottom: 32 },
    headerTitle: { fontSize: 24, fontWeight: 'bold', color: 'white' },
    sectionTitle: { fontSize: 18, fontWeight: 'bold', color: 'white', marginBottom: 16, marginTop: 16 },
    card: { padding: 20 },
    waterRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    waterBtn: { width: 50, height: 50, borderRadius: 25, backgroundColor: 'rgba(255,255,255,0.1)', justifyContent: 'center', alignItems: 'center' },
    waterDisplay: { alignItems: 'center' },
    waterText: { color: 'white', fontSize: 24, fontWeight: 'bold', marginTop: 8 },
    inputGroup: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: AppTheme.colors.white24, paddingBottom: 8 },
    icon: { marginRight: 12 },
    input: { flex: 1, color: 'white', fontSize: 16, height: 40 },
    exerciseEditRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    exerciseIconGroup: { flexDirection: 'row', alignItems: 'center', width: 100 },
    exerciseText: { color: 'white', marginLeft: 12, fontWeight: 'bold', fontSize: 16 },
    minuteControls: { flexDirection: 'row', alignItems: 'center' },
    minBtn: { width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.15)', justifyContent: 'center', alignItems: 'center' },
    minText: { color: 'white', fontWeight: 'bold', fontSize: 16, marginHorizontal: 16 },
    saveBtn: { backgroundColor: AppTheme.colors.vibrantOrange, height: 56, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginTop: 40 },
    saveBtnText: { color: 'white', fontSize: 18, fontWeight: 'bold' }
});
