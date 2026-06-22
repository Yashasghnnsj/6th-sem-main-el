import React, { useState, useEffect } from 'react';
import { View, FlatList, TouchableOpacity, Text, StyleSheet, ActivityIndicator, RefreshControl } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import apiClient from '../services/apiClient';
import { primary, accent, background, textSecondary, shadow, spacing } from '../services/theme';

export default function CropIntelligenceScreen({ navigation }) {
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchCrops = async () => {
    try {
      const { data } = await apiClient.get('/api/crops');
      setCrops(data.crops || []);
    } catch (err) {
      setCrops([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => { fetchCrops(); }, []);

  const renderCrop = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('CropDetail', { cropId: item.id })}>
      <Image source={{ uri: item.image_url || 'https://via.placeholder.com/200x120?text=Crop' }} style={styles.cropImg} contentFit="cover" transition={300} />
      <View style={styles.info}>
        <Text style={styles.cropName}>{item.name}</Text>
        {item.scientific_name && <Text style={styles.scientific}>{item.scientific_name}</Text>}
        <View style={styles.tags}>
          <View style={styles.tag}><Text style={styles.tagText}>{item.region?.split(' ')[0] || 'Karnataka'}</Text></View>
          <View style={styles.tag}><Text style={styles.tagText}>{item.water_need || 'Medium'}</Text></View>
        </View>
      </View>
    </TouchableOpacity>
  );

  if (loading) return <View style={styles.loading}><ActivityIndicator size="large" color={primary} /></View>;

  return (
    <FlatList
      data={crops}
      renderItem={renderCrop}
      keyExtractor={item => String(item.id)}
      numColumns={2}
      contentContainerStyle={{ padding: spacing.sm, backgroundColor: background }}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchCrops(); }} />}
      ListHeaderComponent={() => <Text style={styles.header}>Crop Intelligence Hub</Text>}
      ListEmptyComponent={() => <Text style={{ textAlign: 'center', marginTop: 40, color: textSecondary }}>No crops available</Text>}
    />
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: background },
  header: { fontSize: 22, fontFamily: 'serif', fontWeight: 'bold', color: primary, padding: spacing.md, paddingBottom: spacing.sm },
  card: { flex: 1, margin: 6, backgroundColor: '#fff', borderRadius: 16, overflow: 'hidden', ...shadow },
  cropImg: { height: 110, width: '100%', backgroundColor: '#e0e0e0' },
  info: { padding: 12 },
  cropName: { fontSize: 16, fontWeight: '700', color: primary },
  scientific: { fontSize: 11, color: '#888', fontStyle: 'italic', marginTop: 2 },
  tags: { flexDirection: 'row', marginTop: 8, gap: 4 },
  tag: { backgroundColor: `${accent}20`, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 2 },
  tagText: { fontSize: 10, color: primary, fontWeight: '500' },
});
