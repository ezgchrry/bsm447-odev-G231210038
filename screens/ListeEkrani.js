import React from 'react';
import { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import PixelResim from '../components/PixelResim';
import { KOPEK, irkRenkleri } from '../components/Kopekler';

export default function ListeEkrani({
    navigation }) {
    const [irklar, setIrklar] = useState([]);
    const [yukleniyor, setYukleniyor] = useState(true);
    const [hata, setHata] = useState(null);
    const [arama, setArama] = useState('');

    useEffect(() => {
        fetch('https://dog.ceo/api/breeds/list/all')
            .then((cevap) => cevap.json())
            .then((veri) => {
                const liste = Object.keys(veri.message)
                    .filter((ad) => {
                        const harf = ad[0].toLowerCase();
                        return harf >= 'l' && harf <= 'p';
                    })
                    .map((ad) => ({ ad: ad, altIrklar: veri.message[ad] }));
                setIrklar(liste);
            })
            .catch(() => setHata('Veriler yüklenemedi. İnterneti kontrol edin.'))
            .finally(() => setYukleniyor(false));
    }, []);

    if (yukleniyor) {
        return (
            <View style={styles.orta}>
                <ActivityIndicator size="large" color="#E8812E" />
            </View>
        );
    }

    if (hata) {
        return (
            <View style={styles.orta}>
                <Text>{hata}</Text>
            </View>
        );
    }

    const suzulmus = irklar.filter((item) =>
        item.ad.toLowerCase().includes(arama.toLowerCase())
    );

    return (
        <View style={{ flex: 1 }}>
            <TextInput
                style={styles.arama}
                placeholder="Irk ara..."
                value={arama}
                onChangeText={setArama}
            />
            <FlatList data={suzulmus}
                numColumns={2}
                contentContainerStyle={{ padding: 8 }}
                keyExtractor={(item) => item.ad}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.kart}
                        onPress={() => navigation.navigate('Detay', { irk: item.ad })}
                    >
                        <PixelResim desen={KOPEK} renkler={irkRenkleri(item.ad)} boyut={6} />
                        <Text style={styles.ad} numberOfLines={1} adjustsFontSizeToFit>{item.ad}</Text>
                        <Text style={styles.alt}>Alt ırk sayısı: {item.altIrklar.length}</Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    orta: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    kart: {
        flex: 1,
        margin: 6,
        padding: 14,
        alignItems: 'center',
        backgroundColor: '#FFFDF8',
        borderWidth: 2,
        borderColor: '#8B5E3C',
        borderRadius: 12,
    },
    ad: { fontSize: 18, fontWeight: 'bold', textTransform: 'capitalize', color: '#4A3222' },
    alt: { color: '#9C7A5B', marginTop: 2 },
    arama: { margin: 12, padding: 10, borderWidth: 2, borderColor: '#8B5E3C', borderRadius: 8, color: '#4A3222', backgroundColor: '#FFFDF8' },
});