import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, ScrollView, ActivityIndicator, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import apiClient from '../services/apiClient';
import { primary, accent, background, textSecondary, shadow, spacing, fontSize } from '../services/theme';

const crops = ['Paddy', 'Ragi', 'Maize', 'Sugarcane', 'Groundnut', 'Cotton', 'Jowar', 'Tur'];

export default function EconomicsScreen() {
  const [crop, setCrop] = useState('Paddy');
  const [area, setArea] = useState('1');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    apiClient.get(`/api/economics?crop=${crop}&area=${area || 1}`)
      .then(({ data: res }) => setData(res))
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, [crop, area]);

  return (
    <ScrollView style={{ flex: 1, backgroundColor }}>
      <LinearGradient colors={[primary, '#0D3310']} style={styles.header}>
        <Text style={styles.headerTitle}>Economics Calculator</Text>
        <Text style={styles.headerSub}>Cost of cultivation analysis</Text>
      </LinearGradient>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.cropStrip}>
        {crops.map(c => (
          <TouchableOpacity key={c} style={[styles.chip, crop === c && styles.chipActive]} onPress={() => setCrop(c)}>
            <Text style={[styles.chipText, crop === c && { color: '#fff' }]}>{c}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={{ paddingHorizontal: spacing.md }}>
        <TextInput style={styles.input} placeholder="Area (acres)" value={area} onChangeText={setArea} keyboardType="numeric" />
      </View>

      {loading ? (
        <ActivityIndicator size="large" color={primary} style={{ marginTop: 40 }} />
      ) : data ? (
        <View style={{ paddingHorizontal: spacing.md }}>
          <View style={styles.kpiRow}>
            <View style={styles.kpi}><Text style={styles.kpiValue}>₹{data.total_cost || data.cost}</Text><Text style={styles.kpiLabel}>Total Cost</Text></View>
            <View style={styles.kpi}><Text style={styles.kpiValue}>₹{data.expected_revenue || data.revenue}</Text><Text style={styles.kpiLabel}>Expected Revenue</Text></View>
            <View style={styles.kpi}><Text style={[styles.kpiValue, { color: (data.profit || data.net) >= 0 ? '#16a34a' : '#dc2626' }]}>₹{data.profit || data.net}</Text><Text style={styles.kpiLabel}>Net Profit</Text></View>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Cost Breakdown</Text>
            {data.breakdown && Object.entries(data.breakdown).map(([key, val]) => (
              <View key={key} style={styles.row}><Text style={styles.label}>{key.replace(/_/g, ' ')}</Text><Text style={styles.val}>₹{val}</Text></View>
            ))}
          </View>

          {data.msp && <View style={styles.card}><Text style={styles.cardTitle}>MSP</Text><Text style={{ fontSize: 28, fontWeight: 'bold', color: primary }}>₹{data.msp}/quintal</Text></View>}
        </View>
      ) : (
        <View style={{ alignItems: 'center', marginTop: 40 }}><Ionicons name="calculator-outline" size={48} color={textSecondary} /><Text style={{ color: textSecondary, marginTop: 8 }}>No data available</Text></View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: { padding: spacing.lg },
  headerTitle: { fontSize: fontSize.title, fontFamily: 'serif', color: '#fff', fontWeight: 'bold' },
  headerSub: { fontSize: fontSize.md, color: accent, marginTop: 4 },
  cropStrip: { paddingVertical: spacing.sm, paddingHorizontal: spacing.md, backgroundColor: '#fff' },
  chip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: '#f0f0f0', marginRight: 8 },
  chipActive: { backgroundColor: primary },
  chipText: { fontSize: fontSize.sm, color: '#333', fontWeight: '500' },
  input: { backgroundColor: '#fff', borderRadius: 12, padding: 14, fontSize: fontSize.md, marginTop: spacing.sm, ...shadow },
  kpiRow: { flexDirection: 'row', marginVertical: spacing.md, gap: 8 },
  kpi: { flex: 1, backgroundColor: '#fff', borderRadius: 12, padding: spacing.md, alignItems: 'center', ...shadow },
  kpiValue: { fontSize: fontSize.lg, fontWeight: 'bold', color: primary },
  kpiLabel: { fontSize: fontSize.xs, color: textSecondary, marginTop: 4 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: spacing.md, marginBottom: spacing.md, ...shadow },
  cardTitle: { fontSize: fontSize.lg, fontWeight: 'bold', color: primary, marginBottom: spacing.sm },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  label: { fontSize: fontSize.md, color: textSecondary, textTransform: 'capitalize' },
  val: { fontSize: fontSize.md, fontWeight: '600', color: '#1a1a1a' },
});
