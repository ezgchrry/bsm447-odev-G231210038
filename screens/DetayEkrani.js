import { View, Text, StyleSheet } from 'react-native';

export default function DetayEkrani({route}) {
    const { irk } = route.params;

    return(
        <View style={styles.kapsayici}>
            <Text>Detay ekranı: {irk}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    kapsayici: { flex: 1, alignItems: 'center', justifyContent:'center'},
});