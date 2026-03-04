import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppTheme } from '../theme';
import { GlassContainer } from '../components/GlassContainer';

export const EducationDetailScreen = ({ route, navigation }: any) => {
    const { module } = route.params;
    const [currentSection, setCurrentSection] = useState(0);
    const totalSections = module.sections.length;
    const progress = Math.round(((currentSection + 1) / totalSections) * 100);

    const handleNext = () => {
        if (currentSection < totalSections - 1) {
            setCurrentSection(currentSection + 1);
        } else {
            navigation.goBack();
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <Ionicons name="arrow-back" size={24} color="white" />
                </TouchableOpacity>
                <View style={{ flex: 1 }}>
                    <Text style={styles.headerTitle} numberOfLines={1}>{module.title}</Text>
                    <Text style={styles.progressText}>İlerleme: %{progress}</Text>
                </View>
            </View>

            <View style={styles.progressBarBg}>
                <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <GlassContainer style={styles.readingCard}>
                    {module.image && <Image source={module.image} style={styles.image} />}
                    <Text style={styles.sectionTitle}>Bölüm {currentSection + 1} / {totalSections}</Text>
                    <Text style={styles.bodyText}>{module.sections[currentSection]}</Text>
                </GlassContainer>
            </ScrollView>

            <View style={styles.footer}>
                <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
                    <Text style={styles.nextBtnText}>
                        {currentSection < totalSections - 1 ? 'Sonraki Bölüm' : 'Eğitimi Bitir'}
                    </Text>
                    <Ionicons name={currentSection < totalSections - 1 ? "arrow-forward" : "checkmark-circle"} size={20} color="white" style={{ marginLeft: 8 }} />
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: AppTheme.colors.darkNavy },
    header: { flexDirection: 'row', alignItems: 'center', paddingTop: 60, paddingHorizontal: 24, paddingBottom: 16 },
    backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.1)', justifyContent: 'center', alignItems: 'center', marginRight: 16 },
    headerTitle: { fontSize: 20, fontWeight: 'bold', color: 'white', marginBottom: 4 },
    progressText: { fontSize: 13, color: AppTheme.colors.vibrantOrange, fontWeight: 'bold' },
    progressBarBg: { height: 4, backgroundColor: 'rgba(255,255,255,0.1)', width: '100%' },
    progressBarFill: { height: 4, backgroundColor: AppTheme.colors.vibrantOrange },
    content: { padding: 24, paddingBottom: 120 },
    readingCard: { padding: 24, overflow: 'hidden' },
    image: { width: '100%', height: 180, borderRadius: 12, marginBottom: 20 },
    sectionTitle: { fontSize: 14, color: AppTheme.colors.electricBlue, fontWeight: 'bold', marginBottom: 12 },
    bodyText: { color: 'white', fontSize: 16, lineHeight: 26, letterSpacing: 0.3 },
    footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 24, paddingBottom: 40, backgroundColor: 'rgba(13, 17, 23, 0.9)' },
    nextBtn: { backgroundColor: AppTheme.colors.vibrantOrange, height: 56, borderRadius: 16, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', shadowColor: AppTheme.colors.vibrantOrange, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 8 },
    nextBtnText: { color: 'white', fontSize: 16, fontWeight: 'bold' }
});
