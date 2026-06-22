import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Alert, ActivityIndicator, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import apiClient from '../services/apiClient';
import { primary, accent, background, textSecondary, shadow, spacing, fontSize } from '../services/theme';

export default function CultivationDashboardScreen({ navigation }) {
  const [farms, setFarms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchFarms = async () => {
    try {
      const { data } = await apiClient.get('/api/cultivation/dashboard');
      setFarms(data.farms || []);
    } catch (err) {
      setFarms([]);
    }
    setLoading(false);
    setRefreshing(false);
  };

  useEffect(() => { fetchFarms(); }, []);

  const startNew = () => {
    navigation.navigate('DailyLog', { mode: 'start' });
  };

  if (loading) return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: background }}><ActivityIndicator size="large" color={primary} /></View>;

  const getPhaseColor = (phase) => {
    const phases = { sowing: '#3B82F6', growing: '#16A34A', flowering: '#D4A017', harvesting: '#DC2626', fallow: '#666' };
    return phases[phase?.toLowerCase()] || accent;
  };

  return (
    <FlatList
      style={{ flex: 1, backgroundColor: background }}
      data={farms}
      keyExtractor={(item) => String(item.id)}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchFarms(); }} />}
      ListHeaderComponent={() => (
        <>
          <LinearGradient colors={[primary, '#0D3310']} style={styles.header}>
            <Text style={styles.headerTitle}>Cultivation Tracker</Text>
            <Text style={styles.headerSub}>Manage your farms</Text>
          </LinearGradient>
          <TouchableOpacity style={styles.addBtn} onPress={startNew}>
            <Ionicons name="add-circle" size={24} color="#fff" /><Text style={{ color: '#fff', fontWeight: '700', fontSize: fontSize.md }}> Start New Cultivation</Text>
          </TouchableOpacity>
        </>
      )}
      renderItem={({ item }) => (
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('DailyLog', { farmId: item.id, mode: 'log' })}>
          <View style={styles.cardHeader}>
            <Text style={styles.cropName}>{item.crop_name || item.crop}</Text>
            <View style={[styles.phaseBadge, { backgroundColor: `${getPhaseColor(item.phase)}20` }]}>
              <Text style={{ color: getPhaseColor(item.phase), fontWeight: '600', fontSize: 11 }}>{item.phase || 'Planning'}</Text>
            </View>
          </View>
          <Text style={styles.detail}>📍 {item.location || item.city || '--'}</Text>
          <Text style={styles.detail}>📅 Planted: {item.planting_date || item.start_date || '--'}</Text>
          <Text style={styles.detail}>📐 Area: {item.area} acres</Text>
          {item.days_since && <Text style={styles.detail}>⏱ {item.days_since} days since planting</Text>}
          {item.yield_prediction && <Text style={[styles.detail, { color: accent }]}>📊 Predicted yield: {item.yield_prediction}</Text>}
        </TouchableOpacity>
      )}
      ListEmptyComponent={() => (
        <View style={{ alignItems: 'center', padding: 40 }}>
          <Ionicons name="calendar-outline" size={64} color={textSecondary} />
          <Text style={{ color: textSecondary, marginTop: 12, textAlign: 'center' }}>No farms yet.{'\n'}Tap "Start New Cultivation" to begin</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  header: { padding: spacing.lg },
  headerTitle: { fontSize: fontSize.title, fontFamily: 'serif', color: '#fff', fontWeight: 'bold' },
  headerSub: { fontSize: fontSize.md, color: accent, marginTop: 4 },
  addBtn: { flexDirection: 'row', backgroundColor: accent, borderRadius: 12, padding: 14, justifyContent: 'center', alignItems: 'center', margin: spacing.md, gap: 6 },
  card: { backgroundColor: '#fff', margin: spacing.md, marginTop: 0, marginBottom: spacing.sm, borderRadius: 16, padding: spacing.md, ...shadow },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  cropName: { fontSize: fontSize.lg, fontWeight: 'bold', color: primary },
  phaseBadge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 10 },
  detail: { fontSize: fontSize.sm, color: textSecondary, marginVertical: 2 },
});
