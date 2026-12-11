import { View } from 'react-native';

export default function PixelResim({ desen, renkler, boyut = 5 }) {
    return (
        <View>
            {desen.map((satir, i) => (
                <View key={i} style={{ flexDirection: 'row' }}>
                    {satir.split('').map((harf, j) => (
                        <View
                            key={j}
                            style={{ width: boyut, height: boyut, backgroundColor: renkler[harf] || 'transparent' }}
                        />
                    ))}
                </View>
            ))}
        </View>
    );
}