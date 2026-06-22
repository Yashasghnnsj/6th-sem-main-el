import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import DashboardScreen from '../screens/DashboardScreen';
import CropIntelligenceScreen from '../screens/CropIntelligenceScreen';
import VaniAIChatScreen from '../screens/VaniAIChatScreen';
import MarketHubScreen from '../screens/MarketHubScreen';
import MoreStack from './MoreStack';
import { primary, accent, textLight } from '../services/theme';

const Tab = createBottomTabNavigator();

export default function HomeTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Dashboard') iconName = focused ? 'home' : 'home-outline';
          else if (route.name === 'Crops') iconName = focused ? 'leaf' : 'leaf-outline';
          else if (route.name === 'Vani AI') iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
          else if (route.name === 'Market') iconName = focused ? 'trending-up' : 'trending-up-outline';
          else if (route.name === 'More') iconName = focused ? 'ellipsis-horizontal-circle' : 'ellipsis-horizontal-circle-outline';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: accent,
        tabBarInactiveTintColor: textLight,
        tabBarStyle: { backgroundColor: '#fff', borderTopWidth: 0, paddingBottom: 4, height: 60, elevation: 8 },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Crops" component={CropIntelligenceScreen} />
      <Tab.Screen name="Vani AI" component={VaniAIChatScreen} />
      <Tab.Screen name="Market" component={MarketHubScreen} />
      <Tab.Screen name="More" component={MoreStack} />
    </Tab.Navigator>
  );
}
