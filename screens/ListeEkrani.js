import React from 'react';
import { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity, StyleSheet, TextInput } from 'react-native';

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
                keyExtractor={(item) => item.ad}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.satir}
                        onPress={() => navigation.navigate('Detay', { irk: item.ad })}
                    >
                        <Text style={styles.ad}>{item.ad}</Text>
                        <Text>Alt ırk sayısı: {item.altIrklar.length}</Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    orta: { flex:1, justifyContent: 'center', alignItems: 'center'},
    satir: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#ddd'},
    ad: { fontSize: 18, fontWeight: 'bold', textTransform: 'capitalize'},
    arama: { margin: 12, padding: 10, borderWidth: 1, borderColor: '#ccc', borderRadius: 8 },
});