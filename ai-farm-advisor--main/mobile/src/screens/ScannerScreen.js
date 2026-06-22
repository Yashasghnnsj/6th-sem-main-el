import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, Alert, ActivityIndicator, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';
import apiClient from '../services/apiClient';
import { primary, accent, background, textSecondary, error, success, warning, shadow, spacing, fontSize } from '../services/theme';

export default function ScannerScreen() {
  const [image, setImage] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [activeTab, setActiveTab] = useState('chemical');

  const pickImage = async (useCamera) => {
    const permission = useCamera
      ? await ImagePicker.requestCameraPermissionsAsync()
      : await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return Alert.alert('Permission needed', 'Camera/gallery access required');

    const options = { base64: true, quality: 0.7 };
    const result = useCamera
      ? await ImagePicker.launchCameraAsync(options)
      : await ImagePicker.launchImageLibraryAsync(options);

    if (!result.canceled) {
      setImage(result.assets[0].uri);
      setResult(null);
      analyzeImage(result.assets[0]);
    }
  };

  const analyzeImage = async (asset) => {
    setAnalyzing(true);
    try {
      const formData = new FormData();
      formData.append('image', { uri: asset.uri, type: 'image/jpeg', name: 'plant.jpg' });
      const { data } = await apiClient.post('/api/analyze-image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 30000,
      });
      setResult(data);
    } catch (err) {
      Alert.alert('Analysis failed', err.response?.data?.error || 'Could not analyze the image');
    } finally {
      setAnalyzing(false);
    }
  };

  const reset = () => { setImage(null); setResult(null); };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: background }}>
      <LinearGradient colors={[primary, '#0D3310']} style={styles.header}>
        <Text style={styles.headerTitle}>Smart Disease Scanner</Text>
        <Text style={styles.headerSub}>AI-powered plant disease detection</Text>
      </LinearGradient>

      {!image && (
        <View style={styles.chooseRow}>
          <TouchableOpacity style={styles.chooseBtn} onPress={() => pickImage(true)}>
            <Ionicons name="camera" size={32} color="#fff" /><Text style={styles.chooseText}>Camera</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.chooseBtn} onPress={() => pickImage(false)}>
            <Ionicons name="images" size={32} color="#fff" /><Text style={styles.chooseText}>Gallery</Text>
          </TouchableOpacity>
        </View>
      )}

      {image && (
        <View style={styles.previewContainer}>
          <Image source={{ uri: image }} style={styles.preview} />
          <TouchableOpacity style={styles.closeBtn} onPress={reset}><Ionicons name="close-circle" size={28} color="#fff" /></TouchableOpacity>
        </View>
      )}

      {analyzing && (
        <View style={styles.analyzingContainer}>
          <ActivityIndicator size="large" color={accent} />
          <Text style={styles.analyzingText}>Analyzing plant image...</Text>
          <Text style={styles.analyzingSub}>Checking disease databases</Text>
        </View>
      )}

      {result && (
        <View style={{ paddingHorizontal: spacing.md }}>
          <View style={styles.card}>
            <View style={styles.diseaseHeader}>
              <Ionicons name="bug" size={24} color={error} />
              <Text style={styles.diseaseName}>{result.disease || result.disease_name || 'Unknown'}</Text>
            </View>
            {result.confidence && (
              <View style={styles.confRow}>
                <Text style={styles.confLabel}>Confidence</Text>
                <View style={styles.confBarBg}><View style={[styles.confBarFill, { width: `${result.confidence}%` }]} /></View>
                <Text style={styles.confValue}>{result.confidence}%</Text>
              </View>
            )}
          </View>

          <View style={styles.tabRow}>
            {['chemical', 'organic'].map(t => (
              <TouchableOpacity key={t} style={[styles.tab, activeTab === t && styles.tabActive]} onPress={() => setActiveTab(t)}>
                <Text style={[styles.tabText, activeTab === t && { color: '#fff' }]}>{t.charAt(0).toUpperCase() + t.slice(1)}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>{activeTab === 'chemical' ? 'Chemical Treatment' : 'Organic Treatment'}</Text>
            {(activeTab === 'chemical' ? result.chemical_treatment || result.chemical : result.organic_treatment || result.organic)?.split('\n').map((line, i) => (
              <Text key={i} style={styles.treatmentItem}>• {line}</Text>
            ))}
            <Text style={{ color: textSecondary, fontStyle: 'italic', marginTop: 12 }}>
              {result.description || result.explanation || ''}
            </Text>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: { padding: spacing.lg },
  headerTitle: { fontSize: fontSize.title, fontFamily: 'serif', color: '#fff', fontWeight: 'bold' },
  headerSub: { fontSize: fontSize.md, color: accent, marginTop: 4 },
  chooseRow: { flexDirection: 'row', justifyContent: 'center', gap: 16, margin: spacing.lg },
  chooseBtn: { flex: 1, backgroundColor: primary, borderRadius: 16, padding: 24, alignItems: 'center', ...shadow },
  chooseText: { color: '#fff', marginTop: 8, fontWeight: '600' },
  previewContainer: { position: 'relative', margin: spacing.md },
  preview: { width: '100%', height: 250, borderRadius: 16, backgroundColor: '#e0e0e0' },
  closeBtn: { position: 'absolute', top: 8, right: 8 },
  analyzingContainer: { alignItems: 'center', padding: spacing.xl },
  analyzingText: { color: primary, fontSize: fontSize.lg, fontWeight: '600', marginTop: 12 },
  analyzingSub: { color: textSecondary, marginTop: 4 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: spacing.md, marginBottom: spacing.md, ...shadow },
  diseaseHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  diseaseName: { fontSize: fontSize.xl, fontWeight: 'bold', color: error, flex: 1 },
  confRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  confLabel: { fontSize: fontSize.sm, color: textSecondary, width: 70 },
  confBarBg: { flex: 1, height: 8, backgroundColor: '#e0e0e0', borderRadius: 4 },
  confBarFill: { height: 8, backgroundColor: accent, borderRadius: 4 },
  confValue: { fontSize: fontSize.sm, fontWeight: 'bold', color: primary },
  tabRow: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 12, marginBottom: spacing.md, padding: 4, ...shadow },
  tab: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 8 },
  tabActive: { backgroundColor: primary },
  tabText: { fontSize: fontSize.sm, color: textSecondary, fontWeight: '600' },
  cardTitle: { fontSize: fontSize.lg, fontWeight: 'bold', color: primary, marginBottom: 8 },
  treatmentItem: { fontSize: fontSize.md, color: '#333', marginVertical: 3, lineHeight: 20 },
});
