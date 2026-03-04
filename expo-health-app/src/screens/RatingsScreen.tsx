import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Ionicons, FontAwesome } from '@expo/vector-icons';
import { AppTheme } from '../theme';
import { GlassContainer } from '../components/GlassContainer';

export const RatingsScreen = ({ navigation }: any) => {
    const [rating, setRating] = useState(0);

    const handleSave = () => {
        if (rating === 0) {
            Alert.alert("Hata", "Lütfen bir değerlendirme puanı seçiniz.");
            return;
        }
        Alert.alert("Başarılı", "Değerlendirmeniz alındı. Geri bildiriminiz için teşekkür ederiz!", [
            { text: "Tamam", onPress: () => navigation.goBack() }
        ]);
    };

    return (
        <View style={styles.container}>
            <View style={styles.headerRow}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <Ionicons name="arrow-back" size={24} color="white" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Görüşlerim</Text>
            </View>

            <View style={styles.content}>
                <GlassContainer style={styles.glassWrapper}>
                    <View style={styles.ratingCardInner}>
                        <View style={styles.iconCircle}>
                            <FontAwesome name="star" size={32} color={AppTheme.colors.vibrantOrange} />
                        </View>
                        <Text style={styles.titleText}>Uygulamamızı Değerlendirin</Text>
                        <Text style={styles.subtitleText}>Görüşleriniz, daha iyi bir deneyim sunmamız için bizim için çok değerli.</Text>

                        <View style={styles.starsRow}>
                            {[1, 2, 3, 4, 5].map((star) => (
                                <TouchableOpacity
                                    key={star}
                                    onPress={() => setRating(star)}
                                    activeOpacity={0.6}
                                    style={styles.starButton}
                                >
                                    <FontAwesome
                                        name={star <= rating ? "star" : "star-o"}
                                        size={44}
                                        color={star <= rating ? "#FFD700" : "rgba(255, 255, 255, 0.3)"}
                                    />
                                </TouchableOpacity>
                            ))}
                        </View>

                        <TouchableOpacity style={styles.saveBtn} onPress={handleSave} activeOpacity={0.8}>
                            <Text style={styles.saveBtnText}>GÖNDER</Text>
                        </TouchableOpacity>
                    </View>
                </GlassContainer>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: AppTheme.colors.darkNavy },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: 60,
        paddingHorizontal: 24,
        marginBottom: 10
    },
    backBtn: {
        width: 44, height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255,255,255,0.1)',
        justifyContent: 'center', alignItems: 'center',
        marginRight: 16,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)'
    },
    headerTitle: { fontSize: 26, fontWeight: 'bold', color: 'white', letterSpacing: 0.5 },
    content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
    glassWrapper: { width: '100%', borderRadius: 32 },
    ratingCardInner: { padding: 24, alignItems: 'center' },
    iconCircle: {
        width: 72, height: 72, borderRadius: 36,
        backgroundColor: 'rgba(255, 107, 0, 0.15)',
        justifyContent: 'center', alignItems: 'center',
        marginBottom: 20,
        borderWidth: 1, borderColor: 'rgba(255, 107, 0, 0.3)'
    },
    titleText: { color: 'white', fontSize: 22, fontWeight: 'bold', marginBottom: 12, textAlign: 'center' },
    subtitleText: { color: AppTheme.colors.white70, fontSize: 14, textAlign: 'center', marginBottom: 36, lineHeight: 22, paddingHorizontal: 10 },
    starsRow: { flexDirection: 'row', justifyContent: 'center', width: '100%', marginBottom: 40 },
    starButton: { marginHorizontal: 8, padding: 4 },
    saveBtn: {
        backgroundColor: AppTheme.colors.vibrantOrange,
        width: '100%',
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: AppTheme.colors.vibrantOrange,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
        elevation: 6
    },
    saveBtnText: { color: 'white', fontWeight: 'bold', fontSize: 16, letterSpacing: 1.5 }
});
