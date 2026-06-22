import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import apiClient from '../services/apiClient';
import { primary, accent, background, textSecondary, shadow, spacing, fontSize } from '../services/theme';

export default function CropLifecycleScreen({ route }) {
  const { cropName } = route.params || {};
  const [phases, setPhases] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!cropName) return;
    apiClient.get(`/api/knowledge/${encodeURIComponent(cropName)}/lifecycle`)
      .then(({ data }) => setPhases(data.phases || data.lifecycle || []))
      .catch(() => setPhases([]))
      .finally(() => setLoading(false));
  }, [cropName]);

  if (loading) return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: background }}><ActivityIndicator size="large" color={primary} /></View>;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: background }}>
      <LinearGradient colors={[primary, '#0D3310']} style={styles.header}>
        <Text style={styles.headerTitle}>{cropName}</Text>
        <Text style={styles.headerSub}>Lifecycle Calendar</Text>
      </LinearGradient>

      {phases.length > 0 ? (
        <View style={styles.timeline}>
          {phases.map((phase, i) => (
            <View key={i} style={styles.phaseItem}>
              <View style={styles.dotRow}>
                <View style={styles.dot} />
                {i < phases.length - 1 && <View style={styles.line} />}
              </View>
              <View style={styles.phaseCard}>
                <View style={styles.phaseHeader}>
                  <Text style={styles.phaseName}>{phase.name || phase.phase}</Text>
                  <Text style={styles.phaseDuration}>{phase.duration || phase.days}</Text>
                </View>
                {phase.description && <Text style={styles.phaseDesc}>{phase.description}</Text>}
                {phase.tasks && <Text style={styles.phaseTasks}>Tasks: {phase.tasks}</Text>}
              </View>
            </View>
          ))}
        </View>
      ) : (
        <View style={{ alignItems: 'center', padding: 40 }}>
          <Ionicons name="calendar-outline" size={64} color={textSecondary} />
          <Text style={{ color: textSecondary, marginTop: 12, textAlign: 'center' }}>No lifecycle data available for {cropName}</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: { padding: spacing.lg },
  headerTitle: { fontSize: fontSize.title, fontFamily: 'serif', color: '#fff', fontWeight: 'bold' },
  headerSub: { fontSize: fontSize.md, color: accent, marginTop: 4 },
  timeline: { padding: spacing.md },
  phaseItem: { flexDirection: 'row', marginBottom: 4 },
  dotRow: { width: 24, alignItems: 'center' },
  dot: { width: 14, height: 14, borderRadius: 7, backgroundColor: accent, marginTop: 16 },
  line: { width: 2, flex: 1, backgroundColor: `${accent}40`, marginVertical: -2 },
  phaseCard: { flex: 1, backgroundColor: '#fff', borderRadius: 12, padding: spacing.md, marginLeft: 12, marginBottom: spacing.sm, ...shadow },
  phaseHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  phaseName: { fontSize: fontSize.lg, fontWeight: 'bold', color: primary },
  phaseDuration: { fontSize: fontSize.sm, color: accent, fontWeight: '600' },
  phaseDesc: { fontSize: fontSize.sm, color: textSecondary, marginTop: 6, lineHeight: 18 },
  phaseTasks: { fontSize: fontSize.sm, color: '#1a1a1a', marginTop: 6, fontStyle: 'italic' },
});
