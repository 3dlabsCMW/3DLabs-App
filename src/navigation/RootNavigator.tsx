import { ActivityIndicator, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LoginScreen } from '@/screens/LoginScreen';
import { MainTabs } from '@/navigation/MainTabs';
import { useAuth } from '@/hooks/useAuth';

const Stack = createNativeStackNavigator();

export function RootNavigator() {
  const { firebaseUser, loading, isActive } = useAuth();

  if (loading) return <ActivityIndicator style={{ flex: 1 }} />;

  if (firebaseUser && !isActive) {
    return <Text style={{ padding: 24 }}>Your account is inactive. Please contact admin.</Text>;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {firebaseUser ? (
          <Stack.Screen name="Main" component={MainTabs} />
        ) : (
          <Stack.Screen name="Login" component={LoginScreen} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
