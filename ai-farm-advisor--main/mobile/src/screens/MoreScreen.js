import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { primary, accent, background, textSecondary, shadow, spacing, fontSize } from '../services/theme';

const items = [
  { name: 'Land Analyzer', icon: 'map', screen: 'LandAnalyzer', color: '#8B4513', desc: 'Soil & crop diagnostics' },
  { name: 'Disease Scanner', icon: 'scan', screen: 'Scanner', color: '#DC2626', desc: 'AI disease detection' },
  { name: 'Economics', icon: 'calculator', screen: 'Economics', color: '#D4A017', desc: 'Cost of cultivation' },
  { name: 'Market Forecast', icon: 'trending-up', screen: 'Forecast', color: '#7C3AED', desc: 'Price predictions' },
  { name: 'Cultivation', icon: 'calendar', screen: 'CultivationDashboard', color: '#16A34A', desc: 'Track your farms' },
  { name: 'Settings', icon: 'settings', screen: 'Settings', color: '#666', desc: 'App preferences' },
  { name: 'Profile', icon: 'person-circle', screen: 'Profile', color: primary, desc: 'Your account' },
  { name: 'Admin', icon: 'shield-checkmark', screen: 'Admin', color: '#D4A017', desc: 'System overview' },
];

export default function MoreScreen({ navigation }) {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: background }}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>More Features</Text>
        <Text style={styles.headerSub}>Explore all tools</Text>
      </View>
      <View style={styles.grid}>
        {items.map((item) => (
          <TouchableOpacity key={item.name} style={styles.card} onPress={() => navigation.navigate(item.screen)}>
            <View style={[styles.iconCircle, { backgroundColor: `${item.color}18` }]}>
              <Ionicons name={item.icon} size={28} color={item.color} />
            </View>
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardDesc}>{item.desc}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: primary, padding: spacing.lg },
  headerTitle: { fontSize: fontSize.title, fontFamily: 'serif', color: '#fff', fontWeight: 'bold' },
  headerSub: { fontSize: fontSize.md, color: accent, marginTop: 4 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', padding: spacing.sm },
  card: { width: '46%', margin: '2%', backgroundColor: '#fff', borderRadius: 16, padding: spacing.md, alignItems: 'center', ...shadow },
  iconCircle: { width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center' },
  cardTitle: { fontSize: fontSize.md, fontWeight: '600', color: '#1a1a1a', marginTop: 8 },
  cardDesc: { fontSize: fontSize.xs, color: textSecondary, marginTop: 4, textAlign: 'center' },
});
