import {View, Text, Button, StyleSheet} from 'react-native';

export default function ListeEkrani({navigation}) {
    return (
        <View style={styles.kapsayici}>
            <Text>Liste ekranı</Text>
            <Button
            title="Detaya git(deneme)"
            onPress={() => navigation.navigate('Detay', {irk: 'labrador'})}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    kapsayici: { flex: 1, alignItems: 'center', justifyContent: 'center'},
});