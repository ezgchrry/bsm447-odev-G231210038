import React, { useCallback, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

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
        return <Text style={styles.bos}>Henüz kaydedilen ırk yok.</Text>;
    }

    return (
        <FlatList
            data={liste}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
                <TouchableOpacity
                    style={styles.satir}
                    onPress={() => navigation.navigate('Detay', { irk: item })}
                >
                    <Text style={styles.yazi}>{item}</Text>
                </TouchableOpacity>
            )}
        />
    );
}

const styles = StyleSheet.create({
    bos: { flex: 1, textAlign: 'center', marginTop: 40, fontSize: 16 },
    satir: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#ddd' },
    yazi: { fontSize: 18, textTransform: 'capitalize' },
});