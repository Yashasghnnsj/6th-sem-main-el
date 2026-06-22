import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import apiClient from '../services/apiClient';
import { primary, accent, background, textSecondary, error, success, shadow, spacing, fontSize } from '../services/theme';

const soilTypes = ['Alluvial', 'Black', 'Red', 'Laterite', 'Sandy', 'Clay', 'Loamy'];

export default function LandAnalyzerScreen() {
  const [step, setStep] = useState(1);
  const [city, setCity] = useState('');
  const [soilType, setSoilType] = useState('');
  const [nitrogen, setNitrogen] = useState('');
  const [phosphorus, setPhosphorus] = useState('');
  const [potassium, setPotassium] = useState('');
  const [ph, setPh] = useState('');
  const [area, setArea] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);

  const analyze = async () => {
    if (!city || !soilType) return Alert.alert('Missing info', 'City and soil type are required');
    setLoading(true);
    try {
      const { data } = await apiClient.post('/api/diagnostics/location', {
        city, soil_type: soilType, N: nitrogen || null, P: phosphorus || null,
        K: potassium || null, ph: ph || null, area: area || null,
      });
      setResults(data);
      setStep(3);
    } catch (err) {
      Alert.alert('Error', err.response?.data?.error || 'Analysis failed');
    } finally {
      setLoading(false);
    }
  };

  const renderSuitability = () => {
    if (!results?.suitable_crops) return null;
    return (
      <View>
        <Text style={styles.sectionTitle}>Recommended Crops</Text>
        {results.suitable_crops.map((c, i) => (
          <View key={i} style={styles.cropCard}>
            <View style={styles.cropHeader}>
              <Text style={styles.cropName}>{c.crop || c.name}</Text>
              <View style={[styles.scoreBadge, { backgroundColor: c.score >= 80 ? `${success}20` : c.score >= 60 ? '#fef3c7' : '#fee2e2' }]}>
                <Text style={{ color: c.score >= 80 ? success : c.score >= 60 ? '#d97706' : error, fontWeight: 'bold', fontSize: 12 }}>{c.score || c.suitability}/100</Text>
              </View>
            </View>
            <View style={styles.barBg}><View style={[styles.barFill, { width: `${c.score || c.suitability}%`, backgroundColor: c.score >= 80 ? success : c.score >= 60 ? '#d97706' : error }]} /></View>
            {c.reason && <Text style={styles.reason}>{c.reason}</Text>}
          </View>
        ))}
      </View>
    );
  };

  if (loading) return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: background }}><ActivityIndicator size="large" color={primary} /><Text style={{ marginTop: 12, color: textSecondary }}>Analyzing land...</Text></View>;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: background }}>
      <LinearGradient colors={[primary, '#0D3310']} style={styles.headerGrad}>
        <Text style={styles.headerTitle}>Land Analyzer</Text>
        <Text style={styles.headerSub}>Multi-step soil & crop diagnostic</Text>
      </LinearGradient>

      <View style={styles.stepRow}>
        {[1, 2, 3].map(s => (
          <View key={s} style={[styles.stepDot, step >= s && styles.stepActive]}>
            <Text style={[styles.stepNum, step >= s && { color: '#fff' }]}>{s}</Text>
          </View>
        ))}
      </View>

      {step === 1 && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Location & Soil</Text>
          <TextInput style={styles.input} placeholder="City in Karnataka" value={city} onChangeText={setCity} />
          <Text style={{ fontSize: fontSize.sm, color: textSecondary, marginBottom: 8 }}>Soil Type</Text>
          <View style={styles.soilGrid}>
            {soilTypes.map(s => (
              <TouchableOpacity key={s} style={[styles.soilBtn, soilType === s && styles.soilActive]} onPress={() => setSoilType(s)}>
                <Text style={[styles.soilBtnText, soilType === s && { color: '#fff' }]}>{s}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity style={styles.nextBtn} onPress={() => setStep(2)}>
            <Text style={styles.nextBtnText}>Next</Text><Ionicons name="arrow-forward" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      )}

      {step === 2 && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Soil Nutrients</Text>
          <TextInput style={styles.input} placeholder="Nitrogen (N) kg/ha" value={nitrogen} onChangeText={setNitrogen} keyboardType="numeric" />
          <TextInput style={styles.input} placeholder="Phosphorus (P) kg/ha" value={phosphorus} onChangeText={setPhosphorus} keyboardType="numeric" />
          <TextInput style={styles.input} placeholder="Potassium (K) kg/ha" value={potassium} onChangeText={setPotassium} keyboardType="numeric" />
          <TextInput style={styles.input} placeholder="Soil pH (0-14)" value={ph} onChangeText={setPh} keyboardType="numeric" />
          <TextInput style={styles.input} placeholder="Land area (acres)" value={area} onChangeText={setArea} keyboardType="numeric" />
          <View style={styles.btnRow}>
            <TouchableOpacity style={styles.backBtn} onPress={() => setStep(1)}><Text style={styles.backBtnText}>Back</Text></TouchableOpacity>
            <TouchableOpacity style={styles.nextBtn} onPress={analyze}><Ionicons name="analytics" size={20} color="#fff" /><Text style={styles.nextBtnText}> Analyze</Text></TouchableOpacity>
          </View>
        </View>
      )}

      {step === 3 && results && (
        <View style={{ paddingHorizontal: spacing.md }}>
          {results.climate && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Climate</Text>
              <Text>Temperature: {results.climate.temperature}°C</Text>
              <Text>Humidity: {results.climate.humidity}%</Text>
              <Text>Rainfall: {results.climate.rainfall}mm</Text>
            </View>
          )}
          {results.soil && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Soil Analysis</Text>
              <Text>Type: {results.soil.type || soilType}</Text>
              {results.soil.N && <Text>Nitrogen: {results.soil.N}</Text>}
              {results.soil.P && <Text>Phosphorus: {results.soil.P}</Text>}
              {results.soil.K && <Text>Potassium: {results.soil.K}</Text>}
              {results.soil.pH && <Text>pH: {results.soil.pH}</Text>}
              {results.soil.deficiencies && <Text style={{ color: error }}>Deficiencies: {results.soil.deficiencies.join(', ')}</Text>}
            </View>
          )}
          {renderSuitability()}
          {results.recommendations && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Recommendations</Text>
              {(Array.isArray(results.recommendations) ? results.recommendations : [results.recommendations]).map((r, i) => (
                <Text key={i} style={{ marginVertical: 2 }}>• {r}</Text>
              ))}
            </View>
          )}
          <TouchableOpacity style={[styles.nextBtn, { marginBottom: 40 }]} onPress={() => { setStep(1); setResults(null); }}>
            <Ionicons name="refresh" size={20} color="#fff" /><Text style={styles.nextBtnText}> New Analysis</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  headerGrad: { padding: spacing.lg, paddingTop: 60 },
  headerTitle: { fontSize: fontSize.title, fontFamily: 'serif', color: '#fff', fontWeight: 'bold' },
  headerSub: { fontSize: fontSize.md, color: accent, marginTop: 4 },
  stepRow: { flexDirection: 'row', justifyContent: 'center', marginVertical: spacing.md, gap: 8 },
  stepDot: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#e0e0e0', justifyContent: 'center', alignItems: 'center' },
  stepActive: { backgroundColor: primary },
  stepNum: { fontWeight: 'bold', color: '#666' },
  card: { backgroundColor: '#fff', margin: spacing.md, borderRadius: 16, padding: spacing.md, ...shadow },
  cardTitle: { fontSize: fontSize.lg, fontWeight: 'bold', color: primary, marginBottom: spacing.sm },
  input: { backgroundColor: '#f5f5f5', padding: 14, borderRadius: 12, marginBottom: 12, fontSize: fontSize.md },
  soilGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  soilBtn: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: '#f0f0f0' },
  soilActive: { backgroundColor: primary },
  soilBtnText: { fontSize: fontSize.sm, color: '#333' },
  btnRow: { flexDirection: 'row', gap: 12, marginTop: 8 },
  nextBtn: { flexDirection: 'row', backgroundColor: primary, borderRadius: 12, padding: 14, justifyContent: 'center', alignItems: 'center', gap: 6 },
  nextBtnText: { color: '#fff', fontWeight: '700', fontSize: fontSize.md },
  backBtn: { flex: 1, backgroundColor: '#e0e0e0', borderRadius: 12, padding: 14, alignItems: 'center' },
  backBtnText: { color: '#333', fontWeight: '600' },
  sectionTitle: { fontSize: fontSize.lg, fontWeight: 'bold', color: primary, marginBottom: spacing.sm, marginTop: spacing.sm },
  cropCard: { backgroundColor: '#fff', marginBottom: 8, borderRadius: 12, padding: 12, ...shadow },
  cropHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cropName: { fontSize: fontSize.md, fontWeight: '600', color: '#1a1a1a' },
  scoreBadge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 10 },
  barBg: { height: 6, backgroundColor: '#e0e0e0', borderRadius: 3, marginTop: 8 },
  barFill: { height: 6, borderRadius: 3 },
  reason: { fontSize: fontSize.sm, color: textSecondary, marginTop: 6 },
});
