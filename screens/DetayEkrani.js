import React from 'react';
import { useEffect, useState } from 'react';
import { View, Text, Image, ScrollView, ActivityIndicator, StyleSheet } from 'react-native';

export default function DetayEkrani({ route }) {
    const irk = route.params.irk;
    const [altIrklar, setAltIrklar] = useState([]);
    const [fotolar, setFotolar] = useState([]);
    const [yukleniyor, setYukleniyor] = useState(true);
    const [hata, setHata] = useState(null);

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

    if (yukleniyor) {
        return (
            <View style={styles.orta}>
                <ActivityIndicator size="large" />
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

            <Text style={styles.altBaslik}>Alt Irklar ({altIrklar.length})</Text>
            {altIrklar.length === 0 ? (
                <Text>Bu ırkın alt ırkı yok.</Text>
            ) : (
                altIrklar.map((alt) => <Text key={alt}>• {alt}</Text>)
            )}
            <Text style={styles.altBaslik}>Fotoğraflar</Text>
            {fotolar.map((url) => (
                <Image key={url} source={{ uri: url }} resizeMode ="contain" style={styles.foto} />
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    orta: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    kap: { padding: 16 },
    baslik: { fontSize: 24, fontWeight: 'bold', textTransform: 'capitalize' },
    altBaslik: { fontSize: 18, fontWeight: 'bold', marginTop: 16, marginBottom: 8 },
    foto: { width: '100%', height: 250, borderRadius: 8, marginBottom: 12, backgroundColor: '#e8e8e8' },
});