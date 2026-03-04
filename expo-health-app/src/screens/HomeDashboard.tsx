import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppTheme } from '../theme';
import { GlassContainer } from '../components/GlassContainer';
import { useUser } from '../UserContext';

import { HealthProvider, useHealth } from '../HealthContext';

export const HomeDashboard = ({ navigation }: any) => {
    const { name } = useUser();
    const { waterLevel, walkingMins, sleepHours } = useHealth();

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.greeting}>Merhaba,</Text>
                    <Text style={styles.username}>{name || 'Kullanıcı'}</Text>
                </View>
                <TouchableOpacity style={styles.avatar} onPress={() => navigation.navigate('Profile')}>
                    <Ionicons name="person" size={24} color="white" />
                </TouchableOpacity>
            </View>

            <View style={styles.grid}>
                <FeatureCard
                    title="Günlüğüm"
                    icon="book-outline"
                    color={AppTheme.colors.vibrantOrange}
                    onPress={() => navigation.navigate('Survey')}
                />
                <FeatureCard
                    title="Eğitimlerim"
                    icon="school-outline"
                    color={AppTheme.colors.electricBlue}
                    onPress={() => navigation.navigate('Education')}
                />
                <FeatureCard
                    title="Öneriler"
                    icon="bulb-outline"
                    color="#4ade80"
                    onPress={() => navigation.navigate('Suggestions')}
                />
                <FeatureCard
                    title="Beslenme"
                    icon="restaurant-outline"
                    color="#a78bfa"
                    onPress={() => navigation.navigate('Nutrition')}
                />
                <FeatureCard
                    title="Hatırlatmalar"
                    icon="notifications-outline"
                    color="#facc15"
                    onPress={() => navigation.navigate('Reminders')}
                />
                <FeatureCard
                    title="Görüşlerim"
                    icon="star-outline"
                    color="#f43f5e"
                    onPress={() => navigation.navigate('Ratings')}
                />
            </View>

            <Text style={styles.sectionTitle}>Bugünün Özeti</Text>

            <View style={styles.summaryGrid}>
                <GlassContainer style={styles.summaryMiniCard}>
                    <Ionicons name="walk" size={28} color={AppTheme.colors.vibrantOrange} />
                    <Text style={styles.summaryValue}>{walkingMins} Dk</Text>
                    <Text style={styles.summaryLabel}>Yürüyüş</Text>
                </GlassContainer>

                <GlassContainer style={styles.summaryMiniCard}>
                    <Ionicons name="water" size={28} color={AppTheme.colors.electricBlue} />
                    <Text style={styles.summaryValue}>{waterLevel}/12</Text>
                    <Text style={styles.summaryLabel}>Su Tüketimi</Text>
                </GlassContainer>

                <GlassContainer style={styles.summaryMiniCard}>
                    <Ionicons name="moon" size={28} color="#a78bfa" />
                    <Text style={styles.summaryValue}>{sleepHours} Saat</Text>
                    <Text style={styles.summaryLabel}>Uyku Süresi</Text>
                </GlassContainer>
            </View>

            <GlassContainer style={styles.dailyTipCard}>
                <View style={styles.tipHeader}>
                    <View style={styles.pulseDot} />
                    <Text style={styles.tipTitle}>Akıllı Sağlık Asistanı</Text>
                </View>
                <Text style={styles.tipText}>
                    Harika gidiyorsunuz! Ağrı ve ateş verilerinize göre vücut sıcaklığınız stabil. Dünkü yorgunluğunuzun önüne geçmek için sıvı tüketiminizi biraz daha artırabilirsiniz.
                </Text>
            </GlassContainer>
        </ScrollView>
    );
};

const FeatureCard = ({ title, icon, color, onPress }: any) => (
    <TouchableOpacity style={styles.cardWrapper} onPress={onPress} activeOpacity={0.8}>
        <GlassContainer style={styles.card}>
            <Ionicons name={icon} size={40} color={color} />
            <Text style={styles.cardTitle}>{title}</Text>
        </GlassContainer>
    </TouchableOpacity>
);

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: 'transparent' },
    content: { padding: 24, paddingTop: 60, paddingBottom: 120 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 },
    greeting: { fontSize: 16, color: AppTheme.colors.white70 },
    username: { fontSize: 28, fontWeight: 'bold', color: AppTheme.colors.frostedWhite },
    avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: AppTheme.colors.electricBlue, justifyContent: 'center', alignItems: 'center' },
    grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 24 },
    cardWrapper: { width: '47%', marginBottom: 16 },
    card: { alignItems: 'center', justifyContent: 'center', paddingVertical: 24 },
    cardTitle: { color: 'white', marginTop: 12, fontWeight: 'bold', fontSize: 16 },
    sectionTitle: { fontSize: 20, fontWeight: 'bold', color: 'white', marginBottom: 16 },

    // New Summary Styles
    summaryGrid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
    summaryMiniCard: { width: '31%', paddingVertical: 16, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
    summaryValue: { color: 'white', fontSize: 18, fontWeight: 'bold', marginTop: 12, marginBottom: 4 },
    summaryLabel: { color: AppTheme.colors.white70, fontSize: 11, textAlign: 'center' },

    dailyTipCard: { padding: 20, marginBottom: 20, borderLeftWidth: 4, borderLeftColor: AppTheme.colors.vibrantOrange },
    tipHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
    pulseDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: AppTheme.colors.vibrantOrange, marginRight: 8 },
    tipTitle: { color: AppTheme.colors.vibrantOrange, fontWeight: 'bold', fontSize: 14, letterSpacing: 0.5 },
    tipText: { color: 'white', lineHeight: 22, fontSize: 14 }
});
