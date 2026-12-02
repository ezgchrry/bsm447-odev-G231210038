import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import ListeEkrani from './screens/ListeEkrani';
import DetayEkrani from './screens/DetayEkrani';
import KaydedilenlerEkrani from './screens/KaydedilenlerEkrani'

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function Sekmeler() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Liste" component={ListeEkrani} options={{title: 'Köpek Irkları'}}/>
      <Tab.Screen name="Kaydedilenler" component={KaydedilenlerEkrani} />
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
