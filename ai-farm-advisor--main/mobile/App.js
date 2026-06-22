import React, { useState, useEffect, useRef, useCallback } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { primary, secondary } from './src/services/theme';
import LoginScreen from './src/screens/LoginScreen';
import SignupScreen from './src/screens/SignupScreen';
import HomeTabs from './src/navigation/HomeTabs';
import CropDetailScreen from './src/screens/CropDetailScreen';
import LandAnalyzerScreen from './src/screens/LandAnalyzerScreen';
import ScannerScreen from './src/screens/ScannerScreen';
import EconomicsScreen from './src/screens/EconomicsScreen';
import ForecastScreen from './src/screens/ForecastScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import AdminScreen from './src/screens/AdminScreen';
import CultivationDashboardScreen from './src/screens/CultivationDashboardScreen';
import DailyLogScreen from './src/screens/DailyLogScreen';
import CropLifecycleScreen from './src/screens/CropLifecycleScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const navRef = useRef(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  global.navigateToLogin = useCallback(() => {
    setUser(null);
    navRef.current?.reset({ index: 0, routes: [{ name: 'Login' }] });
  }, []);

  useEffect(() => {
    (async () => {
      const token = await AsyncStorage.getItem('token');
      const userData = await AsyncStorage.getItem('user');
      if (token && userData) setUser(JSON.parse(userData));
      setLoading(false);
    })();
  }, []);

  const handleLogin = useCallback((userData) => setUser(userData), []);

  if (loading) return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: primary }}><ActivityIndicator size="large" color={secondary} /></View>;

  const stackScreenOptions = { headerStyle: { backgroundColor: primary }, headerTintColor: '#fff', headerTitleStyle: { fontWeight: 'bold' }, headerShown: true };

  return (
    <NavigationContainer ref={navRef}>
      <StatusBar style={user ? 'light' : 'dark'} />
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <>
            <Stack.Screen name="Home" component={HomeTabs} />
            <Stack.Screen name="CropDetail" component={CropDetailScreen} options={stackScreenOptions} />
            <Stack.Screen name="LandAnalyzer" component={LandAnalyzerScreen} options={{ ...stackScreenOptions, title: 'Land Analyzer' }} />
            <Stack.Screen name="Scanner" component={ScannerScreen} options={{ ...stackScreenOptions, title: 'Disease Scanner' }} />
            <Stack.Screen name="Economics" component={EconomicsScreen} options={{ ...stackScreenOptions, title: 'Economics' }} />
            <Stack.Screen name="Forecast" component={ForecastScreen} options={{ ...stackScreenOptions, title: 'Market Forecast' }} />
            <Stack.Screen name="Settings" component={SettingsScreen} options={{ ...stackScreenOptions, title: 'Settings' }} />
            <Stack.Screen name="Profile" component={ProfileScreen} options={{ ...stackScreenOptions, title: 'Profile' }} />
            <Stack.Screen name="Admin" component={AdminScreen} options={{ ...stackScreenOptions, title: 'Admin Dashboard' }} />
            <Stack.Screen name="CultivationDashboard" component={CultivationDashboardScreen} options={{ ...stackScreenOptions, title: 'Cultivation' }} />
            <Stack.Screen name="DailyLog" component={DailyLogScreen} options={{ ...stackScreenOptions, title: 'Daily Log' }} />
            <Stack.Screen name="CropLifecycle" component={CropLifecycleScreen} options={{ ...stackScreenOptions, title: 'Lifecycle' }} />
          </>
        ) : (
          <>
            <Stack.Screen name="Login">
              {(props) => <LoginScreen {...props} onLogin={handleLogin} />}
            </Stack.Screen>
            <Stack.Screen name="Signup">
              {(props) => <SignupScreen {...props} onLogin={handleLogin} />}
            </Stack.Screen>
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
