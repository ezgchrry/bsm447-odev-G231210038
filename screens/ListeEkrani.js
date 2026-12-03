import React from 'react';
import { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity, StyleSheet } from 'react-native';

export default function ListeEkrani({
    navigation }) {
    const [irklar, setIrklar] = useState([]);
    const [yukleniyor, setYukleniyor] = useState(true);
    const [hata, setHata] = useState(null);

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

    return (
        <FlatList data={irklar}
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
    );
}

const styles = StyleSheet.create({
    orta: { flex:1, justifyContent: 'center', alignItems: 'center'},
    satir: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#ddd'},
    ad: { fontSize: 18, fontWeight: 'bold', textTransform: 'capitalize'},
});