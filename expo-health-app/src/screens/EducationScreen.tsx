import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppTheme } from '../theme';
import { GlassContainer } from '../components/GlassContainer';

const longText1 = `Multipl Myelom, plazma hücrelerini (bir tür beyaz kan hücresi) etkileyen bir kan kanseridir. Plazma hücreleri antikor üreterek vücudu enfeksiyonlara karşı korur. Hastalık kemik iliğinde aşırı miktarda anormal plazma hücresi birikmesiyle başlar.

Belirtileri arasında en yaygın olanı inatçı kemik ağrılarıdır, özellikle sırt, kaburga ve kalça bölgelerinde görülür. Anormal plazma hücreleri, normal kan üretimini baskılayarak anemiye (kansızlık) yol açabilir. Bu da kendinizi sürekli yorgun, halsiz ve nefes darlığı çeker bir halde hissetmenize sebep olur.

Ayrıca, kemik yıkımının hızlanmasıyla kana aşırı miktarda kalsiyum karışır (hiperkalsemi). Bu durum aşırı susama, mide bulantısı, kabızlık ve kafa karışıklığı gibi nörolojik belirtilere neden olabilir. Böbrek yetmezliği de bu hastalığın sık görülen ve yaşam kalitesini ciddi şekilde etkileyen bir başka komplikasyonudur.`;

const longText2 = `Kemoterapi, kanser hücrelerinin büyümesini ve çoğalmasını durdurmak veya onları tamamen öldürmek için kullanılan oldukça güçlü bir ilaç tedavisidir. Tedavi genellikle bir veya birkaç ilacın kombinasyonu şeklinde ve döngüler halinde (kürler) uygulanır.

Bir tedavi döngüsü genellikle ilacın alındığı günleri ve ardından vücudun normal hücrelerinin kendini toparlayabilmesi için verilen dinlenme süresini kapsar. Bu dinlenme süreci, tedaviye verilen yanıtın değerlendirilmesi ve yan etkilerin yönetilmesi için oldukça önemlidir.

Tedavi süresince kan değerlerinin (özellikle beyaz kan hücrelerinin) düşmesi enfeksiyon riskini çok ciddi oranda artırır. Bu nedenle hastaların kişisel hijyenlerine ekstra dikkat etmeleri, kalabalık ve kapalı ortamlardan uzak durmaları ve ateş gibi enfeksiyon belirtilerinde derhal doktorlarını bilgilendirmeleri gerekmektedir.`;

const longText3 = `Bağışıklık sistemini güçlü tutmak için antioksidan açısından zengin renkli meyve ve sebzeler tüketmek çok büyük önem taşır. Ancak kanser tedavisi gören hastalar için gıda güvenliği normalden çok daha hassas bir konudur.

Beyaz kan hücrelerinin düştüğü dönemlerde vücut enfeksiyonlara tam anlamıyla açıktır. Bu süreçte kesinlikle çiğ veya az pişmiş et, balık (sushi vb.), tavuk ve yumurta tüketilmemelidir. Her besin tamamen ve içi kararana kadar iyi pişmiş olmalıdır.

Ayrıca, sirkeli suda beklemiş dahi olsa iyi yıkanmamış veya dışarıda açıkta satılan yeşillik ve salatalardan uzak durulmalıdır. Mümkünse meyvelerin kabukları tamamen soyularak tüketilmelidir. Şekerli, asitli içecekler ve alkol ise tedaviyi sekteye uğratabileceği için kesinlikle tüketilmemelidir.`;

export const EducationScreen = ({ navigation }: any) => {
    const modules = [
        {
            title: 'Multipl Myelom Nedir?',
            icon: 'information-circle-outline' as any,
            sections: longText1.split('\n\n')
        },
        {
            title: 'Kemoterapi Süreci',
            icon: 'medkit-outline' as any,
            sections: longText2.split('\n\n')
        },
        {
            title: 'Beslenme Önerileri',
            icon: 'restaurant-outline' as any,
            sections: longText3.split('\n\n')
        }
    ];

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <Text style={styles.headerTitle}>Eğitimlerim</Text>
            <Text style={styles.subtext}>Aşağıdaki eğitim modüllerine tıklayarak bölümler halinde okuyabilirsiniz.</Text>

            {modules.map((mod, index) => (
                <View key={index} style={styles.moduleCard}>
                    <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate('EducationDetail', { module: mod })}>
                        <GlassContainer style={styles.cardContent}>
                            <View style={styles.iconContainer}>
                                <Ionicons name={mod.icon} size={28} color={AppTheme.colors.vibrantOrange} />
                            </View>

                            <View style={styles.infoContainer}>
                                <Text style={styles.moduleTitle}>{mod.title}</Text>
                                <Text style={styles.progressText}>{mod.sections.length} Bölüm</Text>
                            </View>

                            <Ionicons name="chevron-forward" size={24} color={AppTheme.colors.white54} />
                        </GlassContainer>
                    </TouchableOpacity>
                </View>
            ))}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: 'transparent' },
    content: { padding: 24, paddingTop: 60, paddingBottom: 100 },
    headerTitle: { fontSize: 28, fontWeight: 'bold', color: 'white', marginBottom: 8 },
    subtext: { color: AppTheme.colors.white70, fontSize: 14, marginBottom: 24, lineHeight: 20 },
    moduleCard: { marginBottom: 16 },
    cardContent: { flexDirection: 'row', alignItems: 'center', padding: 16 },
    iconContainer: { width: 48, height: 48, borderRadius: 12, backgroundColor: 'rgba(255, 107, 0, 0.2)', justifyContent: 'center', alignItems: 'center', marginRight: 16 },
    infoContainer: { flex: 1, marginRight: 16 },
    moduleTitle: { color: 'white', fontWeight: 'bold', fontSize: 16, marginBottom: 8 },
    progressText: { color: AppTheme.colors.electricBlue, fontSize: 13, fontWeight: 'bold' }
});
