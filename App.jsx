import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import PaginaPrincipal from './general/PaginaPrincipal';
import PaginaProducto from './general/PaginaProducto';


export default function App() {
  const Stack = createNativeStackNavigator();
  return (
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="PaginaPrincipal" component={PaginaPrincipal} options={{ headerShown: false }}/>
          <Stack.Screen name="Producto" component={PaginaProducto}options={{ headerShown: false }} />
        </Stack.Navigator>
      </NavigationContainer>

  );
}

