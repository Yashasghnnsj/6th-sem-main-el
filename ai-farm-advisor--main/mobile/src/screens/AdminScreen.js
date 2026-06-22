import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import apiClient from '../services/apiClient';
import { primary, accent, background, textSecondary, shadow, spacing, fontSize } from '../services/theme';

export default function AdminScreen() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    try {
      const [statsRes, usersRes] = await Promise.all([
        apiClient.get('/api/admin/stats'),
        apiClient.get('/api/admin/users'),
      ]);
      setStats(statsRes.data);
      setUsers(usersRes.data.users || []);
    } catch (err) {
      setStats({ total_users: 0, total_farms: 0, total_crops: 12, active_sessions: 0 });
    }
    setLoading(false);
    setRefreshing(false);
  };

  useEffect(() => { fetchData(); }, []);

  if (loading) return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: background }}><ActivityIndicator size="large" color={primary} /></View>;

  const statCards = [
    { label: 'Total Users', value: stats?.total_users || 0, icon: 'people', color: '#3B82F6' },
    { label: 'Active Farms', value: stats?.total_farms || 0, icon: 'home', color: '#16A34A' },
    { label: 'Crops Tracked', value: stats?.total_crops || 12, icon: 'leaf', color: accent },
    { label: 'Sessions', value: stats?.active_sessions || 0, icon: 'pulse', color: '#D4A017' },
  ];

  return (
    <FlatList
      style={{ flex: 1, backgroundColor }}
      data={users}
      keyExtractor={item => String(item.id)}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchData(); }} />}
      ListHeaderComponent={() => (
        <>
          <View style={styles.header}><Text style={styles.headerTitle}>Admin Dashboard</Text><Text style={styles.headerSub}>System overview</Text></View>
          <View style={styles.statsGrid}>{statCards.map((s, i) => (
            <View key={i} style={styles.statCard}>
              <View style={[styles.statIcon, { backgroundColor: `${s.color}15` }]}><Ionicons name={s.icon} size={24} color={s.color} /></View>
              <Text style={styles.statValue}>{s.value}</Text><Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}</View>
          <Text style={styles.sectionTitle}>Registered Users</Text>
        </>
      )}
      renderItem={({ item }) => (
        <View style={styles.userRow}>
          <View style={styles.userAvatar}><Ionicons name="person" size={20} color={primary} /></View>
          <View style={{ flex: 1 }}>
            <Text style={styles.userName}>{item.name || item.email}</Text>
            <Text style={styles.userEmail}>{item.email}</Text>
          </View>
          <Text style={styles.userRole}>{item.role || 'farmer'}</Text>
        </View>
      )}
      ListEmptyComponent={() => <Text style={{ textAlign: 'center', color: textSecondary, padding: 40 }}>No users yet</Text>}
    />
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: primary, padding: spacing.lg },
  headerTitle: { fontSize: fontSize.title, fontFamily: 'serif', color: '#fff', fontWeight: 'bold' },
  headerSub: { fontSize: fontSize.md, color: accent, marginTop: 4 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', padding: spacing.sm },
  statCard: { width: '46%', margin: '2%', backgroundColor: '#fff', borderRadius: 16, padding: spacing.md, alignItems: 'center', ...shadow },
  statIcon: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  statValue: { fontSize: fontSize.xxl, fontWeight: 'bold', color: primary },
  statLabel: { fontSize: fontSize.xs, color: textSecondary, marginTop: 2 },
  sectionTitle: { fontSize: fontSize.lg, fontFamily: 'serif', fontWeight: 'bold', color: primary, padding: spacing.md, paddingBottom: 0 },
  userRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', marginHorizontal: spacing.md, marginVertical: 4, borderRadius: 12, padding: spacing.md, ...shadow },
  userAvatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: `${primary}15`, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  userName: { fontSize: fontSize.md, fontWeight: '600', color: '#1a1a1a' },
  userEmail: { fontSize: fontSize.sm, color: textSecondary },
  userRole: { fontSize: fontSize.xs, color: accent, fontWeight: '500', backgroundColor: `${accent}15`, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
});
