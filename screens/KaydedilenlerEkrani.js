import React, { useCallback, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import PixelResim from '../components/PixelResim';
import { KOPEK, irkRenkleri } from '../components/Kopekler';

export default function KaydedilenlerEkrani({ navigation }) {
    const [liste, setListe] = useState([]);

    useFocusEffect(
        useCallback(() => {
            AsyncStorage.getItem('kaydedilenler').then((veri) => {
                setListe(veri ? JSON.parse(veri) : []);
            });
        }, [])
    );

    if (liste.length === 0) {
        return (
            <View style={styles.kap}>
                <Text style={styles.bos}>Henüz kaydedilen ırk yok.</Text>
            </View>
        );
    }

    return (
        <FlatList
            style={styles.kap}
            contentContainerStyle={{ padding: 8 }}
            data={liste}
            keyExtractor={(item) => item}
            numColumns={2}
            renderItem={({ item }) => (
                <TouchableOpacity
                    style={styles.kart}
                    onPress={() => navigation.navigate('Detay', { irk: item })}
                >
                    <PixelResim desen={KOPEK} renkler={irkRenkleri(item)} boyut={4} />
                    <Text style={styles.yazi} numberOfLines={1} adjustsFontSizeToFit>{item}</Text>
                </TouchableOpacity>
            )}
        />
    );
}

const styles = StyleSheet.create({
    kap: { flex: 1, backgroundColor: '#FFF8EC' },
    bos: { textAlign: 'center', marginTop: 40, fontSize: 16, color: '#4A3222' },
    kart: { flex: 1, margin: 6, padding: 10, alignItems: 'center', backgroundColor: '#FFFDF8', borderWidth: 2, borderColor: '#8B5E3C', borderRadius: 12 },
    yazi: { fontSize: 16, fontWeight: 'bold', color: '#4A3222', marginTop: 6, textTransform: 'capitalize' },
});