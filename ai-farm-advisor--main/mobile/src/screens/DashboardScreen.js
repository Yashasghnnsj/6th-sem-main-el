import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, RefreshControl, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiClient from '../services/apiClient';
import { primary, accent, background, textSecondary, shadow, spacing, fontSize } from '../services/theme';

const quickActions = [
  { name: 'Land Analyzer', icon: 'map', screen: 'LandAnalyzer', color: '#8B4513' },
  { name: 'Crop Hub', icon: 'leaf', screen: 'Crops', color: primary, tab: true },
  { name: 'Vani AI', icon: 'chatbubbles', screen: 'Vani AI', color: '#0D9488', tab: true },
  { name: 'Market', icon: 'trending-up', screen: 'Market', color: '#7C3AED', tab: true },
  { name: 'Disease Scanner', icon: 'scan', screen: 'Scanner', color: '#DC2626' },
  { name: 'Profile', icon: 'person-circle', screen: 'Profile', color: '#D4A017' },
];

export default function DashboardScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [weather, setWeather] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      const userData = await AsyncStorage.getItem('user');
      if (userData) setUser(JSON.parse(userData));
      const u = userData ? JSON.parse(userData) : {};
      const lat = u.lat || 12.9716;
      const lon = u.lon || 77.5946;
      const wRes = await apiClient.get(`/api/env/weather?lat=${lat}&lon=${lon}`);
      setWeather(wRes.data);
    } catch (err) {
      setWeather({ temperature: '--', humidity: '--', rainfall: '--', condition: 'Sunny' });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const onRefresh = async () => { setRefreshing(true); await fetchData(); setRefreshing(false); };

  const handleAction = (item) => {
    if (item.tab) navigation.navigate(item.screen);
    else navigation.navigate(item.screen);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: background }} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
      <LinearGradient colors={[primary, '#0D3310']} style={styles.hero}>
          <Text style={styles.greeting}>Namaskara, {user?.name?.split(' ')[0] || 'Farmer'}</Text>
          <Text style={styles.season}>Kharif 2026</Text>
          {loading ? (
            <ActivityIndicator color={accent} style={{ marginTop: 8 }} />
          ) : weather ? (
            <View style={styles.weatherRow}>
              <View style={styles.wPill}><Ionicons name="thermometer" size={14} color="#fff" /><Text style={styles.wText}>{weather.temperature}°C</Text></View>
              <View style={styles.wPill}><Ionicons name="water" size={14} color="#fff" /><Text style={styles.wText}>{weather.humidity}%</Text></View>
              <View style={styles.wPill}><Ionicons name="rainy" size={14} color="#fff" /><Text style={styles.wText}>{weather.rainfall}mm</Text></View>
            </View>
          ) : null}
      </LinearGradient>

      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.grid}>
        {quickActions.map((item) => (
          <TouchableOpacity key={item.name} style={styles.actionCard} onPress={() => handleAction(item)}>
            <View style={[styles.iconCircle, { backgroundColor: `${item.color}18` }]}>
              <Ionicons name={item.icon} size={26} color={item.color} />
            </View>
            <Text style={styles.actionText}>{item.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.statsBar}>
        <View style={styles.statItem}><Text style={styles.statNum}>286</Text><Text style={styles.statLabel}>Cities</Text></View>
        <View style={styles.divider} />
        <View style={styles.statItem}><Text style={styles.statNum}>12</Text><Text style={styles.statLabel}>Crops</Text></View>
        <View style={styles.divider} />
        <View style={styles.statItem}><Text style={styles.statNum}>33</Text><Text style={styles.statLabel}>Districts</Text></View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hero: { height: 260, justifyContent: 'flex-end', padding: spacing.lg },
  greeting: { fontSize: fontSize.hero, fontFamily: 'serif', color: '#fff', fontWeight: 'bold' },
  season: { color: accent, fontSize: fontSize.lg, marginTop: 2 },
  weatherRow: { flexDirection: 'row', marginTop: 10, gap: 8 },
  wPill: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 4, gap: 4 },
  wText: { color: '#fff', fontSize: fontSize.sm, fontWeight: '600' },
  sectionTitle: { fontSize: fontSize.xl, fontFamily: 'serif', fontWeight: '600', color: primary, marginLeft: spacing.lg, marginTop: spacing.lg, marginBottom: spacing.sm },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: spacing.md },
  actionCard: { width: '29.33%', margin: '2%', backgroundColor: '#fff', borderRadius: 16, padding: spacing.md, alignItems: 'center', ...shadow },
  iconCircle: { width: 52, height: 52, borderRadius: 26, justifyContent: 'center', alignItems: 'center' },
  actionText: { marginTop: 8, fontSize: fontSize.sm, color: '#333', textAlign: 'center', fontWeight: '500' },
  statsBar: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', margin: spacing.lg, backgroundColor: '#fff', borderRadius: 16, padding: spacing.md, ...shadow },
  statItem: { alignItems: 'center' },
  statNum: { fontSize: fontSize.xxl, fontWeight: 'bold', color: primary },
  statLabel: { fontSize: fontSize.sm, color: textSecondary },
  divider: { width: 1, height: 40, backgroundColor: '#e0e0e0' },
});
