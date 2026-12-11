import React from 'react';
import { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView, ActivityIndicator, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function DetayEkrani({ route }) {
    const irk = route.params.irk;
    const [altIrklar, setAltIrklar] = useState([]);
    const [fotolar, setFotolar] = useState([]);
    const [yukleniyor, setYukleniyor] = useState(true);
    const [hata, setHata] = useState(null);
    const [kayitli, setKayitli] = useState(false);

    useEffect(() => {
        Promise.all([
            fetch('https://dog.ceo/api/breed/' + irk + '/list').then((c) => c.json()),
            fetch('https://dog.ceo/api/breed/' + irk + '/images/random/3').then((c) => c.json()),
        ])
            .then(([altVeri, fotoVeri]) => {
                setAltIrklar(altVeri.message);
                setFotolar(fotoVeri.message);
            })
            .catch(() => setHata('Veriler yüklenemedi. İnterneti kontrol edin.'))
            .finally(() => setYukleniyor(false));
    }, [irk]);

    useEffect(() => {
        AsyncStorage.getItem('kaydedilenler').then((veri) => {
            const liste = veri ? JSON.parse(veri) : [];
            setKayitli(liste.includes(irk));
        });
    }, [irk]);

    async function kaydetVeyaKaldir() {
        const veri = await AsyncStorage.getItem('kaydedilenler');
        let liste = veri ? JSON.parse(veri) : [];
        if (kayitli) {
            liste = liste.filter((ad) => ad !== irk);
        } else {
            liste.push(irk);
        }
        await AsyncStorage.setItem('kaydedilenler', JSON.stringify(liste));
        setKayitli(!kayitli);
    }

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

    return (
        <ScrollView contentContainerStyle={styles.kap}>
            <Text style={styles.baslik}>{irk}</Text>

            <TouchableOpacity
                style={[styles.buton, kayitli && styles.butonKayitli]}
                onPress={kaydetVeyaKaldir}
            >
                <Text style={styles.butonYazi}>{kayitli ? 'Kaydı kaldır' : 'Kaydet'}</Text>
            </TouchableOpacity>

            <Text style={styles.altBaslik}>Alt Irklar ({altIrklar.length})</Text>
            {altIrklar.length === 0 ? (
                <Text style={styles.yazi}>Bu ırkın alt ırkı yok.</Text>
            ) : (
                <View style={styles.altSatir}>
                    {altIrklar.map((alt) => (
                        <Text key={alt} style={styles.altEtiket}>🐾 {alt}</Text>
                    ))}
                </View>
            )}
            <Text style={styles.altBaslik}>Fotoğraflar</Text>
            {fotolar.map((url) => (
                <Image key={url} source={{ uri: url }} resizeMode="contain" style={styles.foto} />
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    orta: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFF8EC' },
    kap: { padding: 16, flexGrow: 1, backgroundColor: '#FFF8EC' },
    baslik: { fontSize: 26, fontWeight: 'bold', textTransform: 'capitalize', color: '#4A3222', textAlign: 'center', marginBottom: 12 },
    buton: { backgroundColor: '#E8812E', paddingVertical: 12, borderRadius: 12, alignItems: 'center', borderWidth: 2, borderColor: '#8B5E3C' },
    butonKayitli: { backgroundColor: '#B5835A' },
    butonYazi: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
    altBaslik: { fontSize: 18, fontWeight: 'bold', marginTop: 20, marginBottom: 8, color: '#4A3222' },
    yazi: { color: '#4A3222' },
    altSatir: { flexDirection: 'row', flexWrap: 'wrap' },
    altEtiket: { color: '#4A3222', borderWidth: 2, borderColor: '#8B5E3C', borderRadius: 12, paddingVertical: 4, paddingHorizontal: 10, marginRight: 8, marginBottom: 8, backgroundColor: '#FFFDF8', textTransform: 'capitalize' },
    foto: { width: '100%', height: 250, borderRadius: 12, marginBottom: 12, backgroundColor: '#FFFDF8', borderWidth: 2, borderColor: '#8B5E3C' },
});