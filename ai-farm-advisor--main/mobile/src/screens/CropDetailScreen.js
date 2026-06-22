import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import apiClient from '../services/apiClient';
import { primary, accent, background, textSecondary, error, warning, success, shadow, spacing, fontSize } from '../services/theme';

export default function CropDetailScreen({ route, navigation }) {
  const { cropId } = route.params || {};
  const [crop, setCrop] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (!cropId) return;
    apiClient.get(`/api/crops/${cropId}`)
      .then(({ data }) => setCrop(data.crop))
      .catch(() => setCrop(null))
      .finally(() => setLoading(false));
  }, [cropId]);

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color={primary} /></View>;
  if (!crop) return <View style={styles.center}><Text style={{ color: textSecondary }}>Crop not found</Text></View>;

  const InfoRow = ({ label, value }) => (
    <View style={styles.row}><Text style={styles.label}>{label}</Text><Text style={styles.value}>{value ?? '--'}</Text></View>
  );

  const tabs = ['overview', 'disease', 'lifecycle', 'market'];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: background }}>
      <Image source={{ uri: crop.image_url || 'https://via.placeholder.com/400x200?text=Crop' }} style={styles.cover} contentFit="cover" />
      <View style={styles.headerOverlay}>
        <Text style={styles.cropName}>{crop.name}</Text>
        {crop.scientific_name && <Text style={styles.scientific}>{crop.scientific_name}</Text>}
      </View>

      <View style={styles.tabRow}>
        {tabs.map(t => (
          <TouchableOpacity key={t} style={[styles.tab, activeTab === t && styles.activeTab]} onPress={() => setActiveTab(t)}>
            <Text style={[styles.tabText, activeTab === t && styles.activeTabText]}>{t.charAt(0).toUpperCase() + t.slice(1)}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {activeTab === 'overview' && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Basic Info</Text>
          <InfoRow label="Variety" value={crop.variety} />
          <InfoRow label="Region" value={crop.region} />
          <InfoRow label="Cycle" value={crop.cycle} />
          <InfoRow label="Water Need" value={crop.water_need} />
          <InfoRow label="Yield" value={crop.yield_expected} />
          {crop.soil_type && <InfoRow label="Soil Type" value={crop.soil_type} />}
          {crop.temperature_range && <InfoRow label="Temp Range" value={crop.temperature_range} />}
        </View>
      )}

      {activeTab === 'disease' && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Disease Risks</Text>
          {crop.diseases && crop.diseases.length > 0 ? crop.diseases.slice(0, 8).map((d, i) => {
            const risk = d.risk || 'Low';
            const riskColor = risk === 'High' ? error : risk === 'Medium' ? warning : success;
            return (
              <View key={i} style={[styles.diseaseItem, i < 7 && { borderBottomWidth: 1, borderBottomColor: '#eee' }]}>
                <View style={styles.diseaseHeader}>
                  <Text style={styles.diseaseName}>{d.disease_name || d.name}</Text>
                  <View style={[styles.riskBadge, { backgroundColor: `${riskColor}20` }]}>
                    <Text style={{ color: riskColor, fontWeight: 'bold', fontSize: 11 }}>{risk}</Text>
                  </View>
                </View>
                {d.symptoms && <Text style={styles.diseaseDesc}>Symptoms: {d.symptoms}</Text>}
                {d.treatment && <Text style={styles.diseaseDesc}>Treatment: {d.treatment}</Text>}
              </View>
            );
          }) : <Text style={{ color: textSecondary }}>No disease data available</Text>}
        </View>
      )}

      {activeTab === 'lifecycle' && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Lifecycle Calendar</Text>
          {crop.calendar && crop.calendar.length > 0 ? crop.calendar.map((c, i) => (
            <View key={i} style={styles.lifecycleItem}>
              <View style={styles.phaseDot} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.phaseName}>{c.phase}</Text>
                <Text style={styles.phaseDays}>{c.days}</Text>
              </View>
            </View>
          )) : <Text style={{ color: textSecondary }}>No lifecycle data available</Text>}
          <TouchableOpacity style={styles.aiBtn} onPress={() => navigation.navigate('Vani AI', { cropContext: crop.name })}>
            <Ionicons name="chatbubbles" size={18} color="#fff" /><Text style={styles.aiBtnText}>Ask Vani AI about {crop.name}</Text>
          </TouchableOpacity>
        </View>
      )}

      {activeTab === 'market' && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Market Data</Text>
          {crop.msp ? (
            <View style={{ alignItems: 'center', paddingVertical: 16 }}>
              <Text style={{ fontSize: 36, fontWeight: 'bold', color: primary }}>₹{crop.msp}</Text>
              <Text style={{ color: textSecondary }}>Minimum Support Price / quintal</Text>
            </View>
          ) : <Text style={{ color: textSecondary }}>MSP data not available</Text>}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor },
  cover: { width: '100%', height: 200, position: 'absolute', top: 0 },
  headerOverlay: { backgroundColor: 'rgba(0,0,0,0.5)', padding: spacing.lg, paddingTop: 120, marginBottom: 8 },
  cropName: { fontSize: fontSize.title, fontFamily: 'serif', color: '#fff', fontWeight: 'bold' },
  scientific: { fontSize: fontSize.md, color: accent, fontStyle: 'italic', marginTop: 4 },
  tabRow: { flexDirection: 'row', backgroundColor: '#fff', margin: spacing.md, borderRadius: 12, padding: 4, ...shadow },
  tab: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 8 },
  activeTab: { backgroundColor: primary },
  tabText: { fontSize: fontSize.sm, color: textSecondary, fontWeight: '600' },
  activeTabText: { color: '#fff' },
  card: { backgroundColor: '#fff', margin: spacing.md, marginTop: 0, borderRadius: 16, padding: spacing.md, ...shadow },
  cardTitle: { fontSize: fontSize.lg, fontWeight: 'bold', color: primary, marginBottom: spacing.sm },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  label: { fontSize: fontSize.md, color: textSecondary },
  value: { fontSize: fontSize.md, color: '#1a1a1a', fontWeight: '500' },
  diseaseItem: { paddingVertical: 10 },
  diseaseHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  diseaseName: { fontSize: fontSize.md, fontWeight: '600', color: '#1a1a1a', flex: 1 },
  diseaseDesc: { fontSize: fontSize.sm, color: textSecondary, marginTop: 4 },
  riskBadge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 10 },
  lifecycleItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  phaseDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: accent },
  phaseName: { fontSize: fontSize.md, fontWeight: '600', color: '#1a1a1a' },
  phaseDays: { fontSize: fontSize.sm, color: textSecondary, marginTop: 2 },
  aiBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: primary, borderRadius: 12, padding: 12, marginTop: spacing.md, gap: 8 },
  aiBtnText: { color: '#fff', fontWeight: '600', fontSize: fontSize.md },
});
