import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, LayoutAnimation, UIManager, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppTheme } from '../theme';
import { GlassContainer } from '../components/GlassContainer';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

export const RemindersScreen = ({ navigation }: any) => {
    const [reminders, setReminders] = useState([
        { id: '1', title: 'Yeni Öneri Eklendi', date: '09.08.25 09:05' },
        { id: '2', title: 'Görüşlerimi puanlayalım ✅', message: 'Uygulamamızı kullanma sürecini tamamlayan hastalarımızdan ricamızdır. Buraya tıklayarak uygulamaya ilişkin görüşbildirin.', date: '26.07.25 09:34' },
        { id: '3', title: 'Yeni Bilgi Paylaşımı Eklendi', date: '25.07.25 22:44' },
        { id: '4', title: 'Okumadığınız eğitimleriniz var mı? 📚', message: 'Kontrol için tıklayalım.', date: '25.07.25 22:36' },
        { id: '5', title: 'Bugün yürüyüşler yapıldı mı?', message: 'Egzersiz, beslenme ve günlük kaydınızı doldurun.', date: '25.07.25 22:32' },
    ]);

    const deleteReminder = (id: string) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setReminders(reminders.filter(r => r.id !== id));
    };

    return (
        <View style={styles.container}>
            <View style={styles.headerRow}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <Ionicons name="arrow-back" size={24} color="white" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Hatırlatmalarım</Text>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {reminders.map((rem) => (
                    <GlassContainer key={rem.id} style={styles.reminderCard}>
                        <View style={styles.iconBox}>
                            <Ionicons name="notifications" size={24} color={AppTheme.colors.vibrantOrange} />
                        </View>

                        <View style={styles.textContainer}>
                            <View style={styles.cardHeader}>
                                <Text style={styles.titleText} numberOfLines={2}>{rem.title}</Text>
                                <Text style={styles.dateText}>{rem.date}</Text>
                            </View>
                            {rem.message && <Text style={styles.messageText}>{rem.message}</Text>}
                        </View>

                        <TouchableOpacity onPress={() => deleteReminder(rem.id)} style={styles.deleteBtn}>
                            <Ionicons name="trash-outline" size={22} color="#ef4444" />
                        </TouchableOpacity>
                    </GlassContainer>
                ))}

                {reminders.length === 0 && (
                    <Text style={styles.emptyText}>Bekleyen hatırlatmanız bulunmamaktadır.</Text>
                )}
            </ScrollView>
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
        width: 40, height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.1)',
        justifyContent: 'center', alignItems: 'center',
        marginRight: 16
    },
    headerTitle: { fontSize: 28, fontWeight: 'bold', color: 'white' },
    content: { padding: 24, paddingBottom: 100 },
    reminderCard: { flexDirection: 'row', padding: 16, marginBottom: 16, alignItems: 'center' },
    iconBox: {
        width: 48, height: 48,
        borderRadius: 24,
        backgroundColor: 'rgba(255, 107, 0, 0.15)',
        justifyContent: 'center', alignItems: 'center',
        marginRight: 12
    },
    textContainer: { flex: 1, paddingRight: 8 },
    cardHeader: { flexDirection: 'column', marginBottom: 4 },
    titleText: { color: 'white', fontWeight: 'bold', fontSize: 14, marginBottom: 4 },
    dateText: { color: AppTheme.colors.white54, fontSize: 11 },
    messageText: { color: AppTheme.colors.white70, fontSize: 13, lineHeight: 18, marginTop: 4 },
    deleteBtn: { padding: 8, marginLeft: 4 },
    emptyText: { color: AppTheme.colors.white54, textAlign: 'center', marginTop: 40, fontSize: 16 }
});
