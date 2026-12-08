import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import ListeEkrani from './screens/ListeEkrani';
import DetayEkrani from './screens/DetayEkrani';
import KaydedilenlerEkrani from './screens/KaydedilenlerEkrani'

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
    <Tab.Navigator>
      <Tab.Screen name="Liste" component={ListeEkrani} options={{title: 'Köpek Irkları'}}/>
      <Tab.Screen name="Kaydedilenler" component={KaydedilenlerEkrani} options={{ tabBarBadge: sayi > 0 ? sayi : undefined }} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Sekmeler" component={Sekmeler} options={{headerShown: false}}/>
        <Stack.Screen name="Detay" component={DetayEkrani}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
