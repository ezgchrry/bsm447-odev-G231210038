import { View, Text } from 'react-native';
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import ListeEkrani from './screens/ListeEkrani';
import DetayEkrani from './screens/DetayEkrani';
import KaydedilenlerEkrani from './screens/KaydedilenlerEkrani'

import PixelResim from './components/PixelResim';

const KALP = [
  '.KK...KK.',
  'KKKK.KKKK',
  'KKKKKKKKK',
  'KKKKKKKKK',
  '.KKKKKKK.',
  '..KKKKK..',
  '...KKK...',
  '....K....',
];

const PATI = [
  '...KK...KK...',
  '..KKKK.KKKK..',
  '..KKKK.KKKK..',
  'KK..KK.KK..KK',
  'KKK.......KKK',
  'KKK..KKK..KKK',
  '.K..KKKKK..K.',
  '...KKKKKKK...',
  '..KKKKKKKKK..',
  '..KKKKKKKKK..',
  '...KKK.KKK...',
];

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function Sekmeler() {

  const [sayi, setSayi] = useState(0);

  useFocusEffect(
    useCallback(() => {
      AsyncStorage.getItem('kaydedilenler').then((veri) => {
        setSayi(veri ? JSON.parse(veri).length : 0);
      });
    }, [])
  );

  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#FFF8EC', borderBottomWidth: 2, borderBottomColor: '#8B5E3C' },
        headerTitleStyle: { color: '#4A3222', fontWeight: 'bold' },
        tabBarStyle: { backgroundColor: '#FFF8EC', borderTopWidth: 2, borderTopColor: '#8B5E3C' },
        tabBarActiveTintColor: '#E8812E',
        tabBarInactiveTintColor: '#B5835A',
        tabBarLabelStyle: { fontWeight: 'bold', fontSize: 13 },
        sceneStyle: { backgroundColor: '#FFF8EC' },
        tabBarIcon: ({ color }) => (
          <PixelResim desen={KALP} renkler={{ K: color }} boyut={3} />
        ),
      }}
    >
      <Tab.Screen
        name="Liste"
        component={ListeEkrani}
        options={{
          title: 'Köpek Irkları (L–P)',
          headerTitle: ({ children, tintColor }) => (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <PixelResim desen={PATI} renkler={{ K: '#E8812E' }} boyut={3} />
              <Text style={{ marginLeft: 8, fontSize: 18, fontWeight: 'bold', color: '#4A3222' }}>
                {children}
              </Text>
            </View>
          ),
        }}
      />
      <Tab.Screen name="Kaydedilenler" component={KaydedilenlerEkrani} options={{ tabBarBadge: sayi > 0 ? sayi : undefined }} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Sekmeler" component={Sekmeler} options={{ headerShown: false }} />
        <Stack.Screen
          name="Detay"
          component={DetayEkrani}
          options={{
            title: 'Irk Detayı',
            headerBackTitle: 'Geri',
            headerStyle: { backgroundColor: '#FFF8EC' },
            headerTintColor: '#4A3222',
            headerTitleStyle: { fontWeight: 'bold' },
            headerShadowVisible: false,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
