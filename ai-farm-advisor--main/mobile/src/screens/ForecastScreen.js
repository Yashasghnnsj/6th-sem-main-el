import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LineChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import apiClient from '../services/apiClient';
import { primary, accent, background, textSecondary, shadow, spacing, fontSize } from '../services/theme';

const screenWidth = Dimensions.get('window').width;
const crops = ['Paddy', 'Ragi', 'Maize', 'Sugarcane', 'Groundnut', 'Cotton', 'Jowar', 'Tur'];

export default function ForecastScreen() {
  const [selectedCrop, setSelectedCrop] = useState('Paddy');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    apiClient.get(`/api/market/forecast?crop=${selectedCrop}`)
      .then(({ data: res }) => setData(res))
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, [selectedCrop]);

  return (
    <ScrollView style={{ flex: 1, backgroundColor }}>
      <LinearGradient colors={['#7C3AED', '#5B21B6']} style={styles.header}>
        <Text style={styles.headerTitle}>Market Forecast</Text>
        <Text style={styles.headerSub}>90-day price predictions</Text>
      </LinearGradient>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.strip}>
        {crops.map(c => (
          <TouchableOpacity key={c} style={[styles.chip, selectedCrop === c && styles.chipActive]} onPress={() => setSelectedCrop(c)}>
            <Text style={[styles.chipText, selectedCrop === c && { color: '#fff' }]}>{c}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {loading ? (
        <ActivityIndicator size="large" color={primary} style={{ marginTop: 40 }} />
      ) : data ? (
        <>
          <View style={styles.kpiRow}>
            <View style={styles.kpi}><Text style={styles.kpiValue}>₹{data.current_price || data.msp || '--'}</Text><Text style={styles.kpiLabel}>Current</Text></View>
            <View style={styles.kpi}><Text style={styles.kpiValue}>₹{data.forecast_price || data.predicted || '--'}</Text><Text style={styles.kpiLabel}>Forecast (90d)</Text></View>
            <View style={styles.kpi}><Text style={[styles.kpiValue, { color: data.sentiment === 'bullish' ? '#16a34a' : '#dc2626' }]}>{data.sentiment || '--'}</Text><Text style={styles.kpiLabel}>Sentiment</Text></View>
          </View>

          {data.history && data.history.length > 0 && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Price Trend</Text>
              <LineChart
                data={{ labels: data.history.filter((_, i) => i % 10 === 0).map(p => p.date?.slice(5) || ''), datasets: [{ data: data.history.map(p => p.price || 0), color: () => '#7C3AED' }] }}
                width={screenWidth - 48} height={200} yAxisSuffix="₹"
                chartConfig={{ backgroundColor: '#fff', backgroundGradientFrom: '#fff', backgroundGradientTo: '#fff', decimalPlaces: 0, color: () => '#7C3AED', labelColor: () => textSecondary, propsForDots: { r: '3', strokeWidth: '2', stroke: accent } }}
                bezier style={{ borderRadius: 12 }}
              />
            </View>
          )}

          {data.analysis && <View style={styles.card}><Text style={styles.cardTitle}>AI Analysis</Text><Text style={{ lineHeight: 22 }}>{data.analysis}</Text></View>}
        </>
      ) : (
        <View style={{ alignItems: 'center', marginTop: 40 }}><Ionicons name="trending-down" size={48} color={textSecondary} /><Text style={{ color: textSecondary, marginTop: 8 }}>No forecast data available</Text></View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: { padding: spacing.lg },
  headerTitle: { fontSize: fontSize.title, fontFamily: 'serif', color: '#fff', fontWeight: 'bold' },
  headerSub: { fontSize: fontSize.md, color: '#ddd', marginTop: 4 },
  strip: { paddingVertical: spacing.sm, paddingHorizontal: spacing.md, backgroundColor: '#fff' },
  chip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: '#f0f0f0', marginRight: 8 },
  chipActive: { backgroundColor: '#7C3AED' },
  chipText: { fontSize: fontSize.sm, color: '#333', fontWeight: '500' },
  kpiRow: { flexDirection: 'row', margin: spacing.md, gap: 8 },
  kpi: { flex: 1, backgroundColor: '#fff', borderRadius: 12, padding: spacing.md, alignItems: 'center', ...shadow },
  kpiValue: { fontSize: fontSize.lg, fontWeight: 'bold', color: '#1a1a1a' },
  kpiLabel: { fontSize: fontSize.xs, color: textSecondary, marginTop: 4 },
  card: { backgroundColor: '#fff', margin: spacing.md, marginTop: 0, borderRadius: 16, padding: spacing.md, ...shadow },
  cardTitle: { fontSize: fontSize.lg, fontWeight: 'bold', color: primary, marginBottom: spacing.sm },
});
