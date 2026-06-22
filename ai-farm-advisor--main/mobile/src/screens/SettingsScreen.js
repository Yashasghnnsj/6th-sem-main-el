import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, ScrollView, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiClient from '../services/apiClient';
import { primary, accent, background, textSecondary, shadow, spacing, fontSize } from '../services/theme';

export default function SettingsScreen({ navigation }) {
  const [settings, setSettings] = useState({
    language: 'en', region: 'karnataka', notifications: true, llm_provider: 'openrouter', api_key: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await apiClient.get('/api/settings');
        setSettings(prev => ({ ...prev, ...data.settings }));
      } catch (err) { /* use defaults */ }
      setLoading(false);
    })();
  }, []);

  const updateSetting = async (key, value) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    setSaving(true);
    try {
      await apiClient.post('/api/settings', { settings: newSettings });
    } catch (err) {
      Alert.alert('Error', 'Failed to save setting');
    }
    setSaving(false);
  };

  if (loading) return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: background }}><ActivityIndicator size="large" color={primary} /></View>;

  const SettingRow = ({ label, icon, children }) => (
    <View style={styles.row}>
      <View style={styles.rowLeft}><Ionicons name={icon} size={20} color={primary} /><Text style={styles.rowLabel}>{label}</Text></View>
      {children}
    </View>
  );

  return (
    <ScrollView style={{ flex: 1, backgroundColor: background }}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings Terminal</Text>
        {saving && <ActivityIndicator size="small" color={accent} />}
      </View>

      <View style={styles.section}><Text style={styles.sectionTitle}>Language & Region</Text>
        <SettingRow label="Language" icon="language">
          <TouchableOpacity onPress={() => updateSetting('language', settings.language === 'en' ? 'kn' : 'en')} style={styles.pill}>
            <Text style={styles.pillText}>{settings.language === 'en' ? 'English' : 'ಕನ್ನಡ'}</Text>
          </TouchableOpacity>
        </SettingRow>
        <SettingRow label="Region" icon="map">
          <Text style={{ color: textSecondary }}>{settings.region}</Text>
        </SettingRow>
      </View>

      <View style={styles.section}><Text style={styles.sectionTitle}>Notifications</Text>
        <SettingRow label="Push Notifications" icon="notifications">
          <Switch value={settings.notifications} onValueChange={v => updateSetting('notifications', v)} trackColor={{ false: '#ccc', true: accent }} thumbColor={settings.notifications ? primary : '#f4f3f4'} />
        </SettingRow>
      </View>

      <View style={styles.section}><Text style={styles.sectionTitle}>AI Provider</Text>
        <SettingRow label="LLM Provider" icon="server">
          <TouchableOpacity onPress={() => updateSetting('llm_provider', settings.llm_provider === 'openrouter' ? 'ollama' : 'openrouter')} style={styles.pill}>
            <Text style={styles.pillText}>{settings.llm_provider}</Text>
          </TouchableOpacity>
        </SettingRow>
      </View>

      <View style={styles.section}><Text style={styles.sectionTitle}>Account</Text>
        <TouchableOpacity style={styles.dangerBtn} onPress={() => {
          Alert.alert('Logout', 'Are you sure?', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Logout', style: 'destructive', onPress: async () => {
              await AsyncStorage.multiRemove(['token', 'user']);
              global.navigateToLogin();
            }},
          ]);
        }}>
          <Ionicons name="log-out" size={20} color="#fff" /><Text style={{ color: '#fff', fontWeight: '600' }}> Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: primary, padding: spacing.lg },
  headerTitle: { fontSize: fontSize.title, fontFamily: 'serif', color: '#fff', fontWeight: 'bold' },
  section: { backgroundColor: '#fff', margin: spacing.md, marginBottom: 0, borderRadius: 16, padding: spacing.md, ...shadow },
  sectionTitle: { fontSize: fontSize.md, fontWeight: 'bold', color: primary, marginBottom: spacing.sm },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  rowLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  rowLabel: { fontSize: fontSize.md, color: '#333' },
  pill: { backgroundColor: `${primary}15`, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  pillText: { color: primary, fontWeight: '500', fontSize: fontSize.sm },
  dangerBtn: { flexDirection: 'row', backgroundColor: '#DC2626', borderRadius: 12, padding: 14, justifyContent: 'center', alignItems: 'center' },
});
