import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppTheme } from '../theme';
import { GlassContainer } from '../components/GlassContainer';

export const SuggestionsScreen = ({ navigation }: any) => {
    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginRight: 16 }}>
                    <Ionicons name="arrow-back" size={28} color="white" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Günlük Öneriler</Text>
            </View>

            <Text style={styles.sectionTitle}>Sizin İçin Seçilenler</Text>

            <GlassContainer style={styles.suggestionCard}>
                <View style={styles.iconWrapper}>
                    <Ionicons name="water" size={32} color={AppTheme.colors.electricBlue} />
                </View>
                <Text style={styles.cardTitle}>Su Tüketimini Artırın</Text>
                <Text style={styles.cardDesc}>
                    Dünkü yorgunluk seviyeniz biraz yüksekti. Gün içinde en az 2 litre (yaklaşık 8 bardak) su içmek baş ağrılarınızı ve kronik yorgunluğunuzu hafifletecektir.
                </Text>
            </GlassContainer>

            <GlassContainer style={styles.suggestionCard}>
                <View style={styles.iconWrapper}>
                    <Ionicons name="moon" size={32} color={AppTheme.colors.vibrantOrange} />
                </View>
                <Text style={styles.cardTitle}>Uyku Düzeninize Dikkat Edin</Text>
                <Text style={styles.cardDesc}>
                    Geç başlanan uyku bağışıklık sisteminizi düşürebilir. Sizin profilinizdeki hastalar için her gün aynı saatte yatıp kalkmak çok önemlidir.
                </Text>
            </GlassContainer>

            <GlassContainer style={styles.suggestionCard}>
                <View style={styles.iconWrapper}>
                    <Ionicons name="flower" size={32} color="#4ade80" />
                </View>
                <Text style={styles.cardTitle}>Nefes Egzersizleri</Text>
                <Text style={styles.cardDesc}>
                    Ağrı hissettiğiniz anlarda 5 dakika boyunca diyafram nefesi alarak (4 saniyede al, 6 saniyede ver) vücut oksijenlenmesini destekleyebilirsiniz.
                </Text>
            </GlassContainer>

        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: AppTheme.colors.darkNavy },
    content: { padding: 24, paddingTop: 60, paddingBottom: 100 },
    header: { flexDirection: 'row', alignItems: 'center', marginBottom: 32 },
    headerTitle: { fontSize: 24, fontWeight: 'bold', color: 'white' },
    sectionTitle: { fontSize: 18, fontWeight: 'bold', color: 'white', marginBottom: 20 },
    suggestionCard: { padding: 20, marginBottom: 16 },
    iconWrapper: { marginBottom: 16 },
    cardTitle: { color: 'white', fontWeight: 'bold', fontSize: 18, marginBottom: 8 },
    cardDesc: { color: AppTheme.colors.white70, fontSize: 14, lineHeight: 22 }
});
