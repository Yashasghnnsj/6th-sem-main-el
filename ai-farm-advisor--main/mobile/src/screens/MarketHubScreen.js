import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LineChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';
import apiClient from '../services/apiClient';
import { primary, accent, background, textSecondary, market, shadow, spacing, fontSize } from '../services/theme';

const screenWidth = Dimensions.get('window').width;
const crops = ['Paddy', 'Ragi', 'Maize', 'Sugarcane', 'Groundnut', 'Cotton', 'Jowar', 'Tur', 'Greengram', 'Potato'];

export default function MarketHubScreen() {
  const [selectedCrop, setSelectedCrop] = useState('Paddy');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    apiClient.get(`/api/market-data?crop=${selectedCrop}`)
      .then(({ data: res }) => setData(res))
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, [selectedCrop]);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: background }}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Market Hub</Text>
        <Text style={styles.headerSub}>MSP, prices & forecasts</Text>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.cropStrip}>
        {crops.map(c => (
          <TouchableOpacity key={c} style={[styles.cropChip, selectedCrop === c && styles.cropActive]} onPress={() => setSelectedCrop(c)}>
            <Text style={[styles.cropChipText, selectedCrop === c && { color: '#fff' }]}>{c}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {loading ? (
        <ActivityIndicator size="large" color={primary} style={{ marginTop: 40 }} />
      ) : data ? (
        <>
          <View style={styles.kpiRow}>
            <View style={styles.kpi}><Text style={styles.kpiValue}>₹{data.msp || '--'}</Text><Text style={styles.kpiLabel}>MSP/quintal</Text></View>
            <View style={styles.kpi}><Text style={styles.kpiValue}>{data.supply_index || '--'}</Text><Text style={styles.kpiLabel}>Supply Index</Text></View>
            <View style={styles.kpi}><Text style={[styles.kpiValue, { color: data.trend === 'up' ? '#16a34a' : '#dc2626' }]}>{data.trend === 'up' ? '↑' : '↓'} {data.trend || '--'}</Text><Text style={styles.kpiLabel}>Trend</Text></View>
          </View>

          {data.price_history && data.price_history.length > 0 && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Price History (90 days)</Text>
              <LineChart
                data={{
                  labels: data.price_history.filter((_, i) => i % 10 === 0).map(p => p.date?.slice(5) || ''),
                  datasets: [{ data: data.price_history.map(p => p.price || 0) }],
                }}
                width={screenWidth - 48}
                height={200}
                yAxisSuffix="₹"
                chartConfig={{
                  backgroundColor: '#fff', backgroundGradientFrom: '#fff', backgroundGradientTo: '#fff',
                  decimalPlaces: 0, color: () => primary, labelColor: () => textSecondary,
                  propsForDots: { r: '3', strokeWidth: '2', stroke: accent },
                }}
                bezier
                style={{ borderRadius: 12 }}
              />
            </View>
          )}

          {data.forecast && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>90-Day Forecast</Text>
              <Text style={styles.forecastText}>{data.forecast}</Text>
            </View>
          )}

          {data.ai_analysis && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>AI Analysis</Text>
              <Text style={{ color: '#333', lineHeight: 22 }}>{data.ai_analysis}</Text>
            </View>
          )}
        </>
      ) : (
        <View style={{ alignItems: 'center', marginTop: 40 }}>
          <Ionicons name="cloud-offline" size={48} color={textSecondary} />
          <Text style={{ color: textSecondary, marginTop: 12 }}>No market data available</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: market, padding: spacing.lg },
  headerTitle: { fontSize: fontSize.title, fontFamily: 'serif', color: '#fff', fontWeight: 'bold' },
  headerSub: { fontSize: fontSize.md, color: '#ddd', marginTop: 4 },
  cropStrip: { paddingVertical: spacing.sm, paddingHorizontal: spacing.md, backgroundColor: '#fff' },
  cropChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: '#f0f0f0', marginRight: 8 },
  cropActive: { backgroundColor: market },
  cropChipText: { fontSize: fontSize.sm, color: '#333', fontWeight: '500' },
  kpiRow: { flexDirection: 'row', margin: spacing.md, gap: 8 },
  kpi: { flex: 1, backgroundColor: '#fff', borderRadius: 12, padding: spacing.md, alignItems: 'center', ...shadow },
  kpiValue: { fontSize: fontSize.xl, fontWeight: 'bold', color: primary },
  kpiLabel: { fontSize: fontSize.xs, color: textSecondary, marginTop: 4 },
  card: { backgroundColor: '#fff', margin: spacing.md, marginTop: 0, borderRadius: 16, padding: spacing.md, ...shadow },
  cardTitle: { fontSize: fontSize.lg, fontWeight: 'bold', color: primary, marginBottom: spacing.sm },
  forecastText: { color: textSecondary, lineHeight: 20 },
});
