import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function AchievementsScreen({ navigation }) {
  // Gamified achievements list map
  const badges = [
    { id: '1', title: 'First Dose Logged', desc: 'Took your first scheduled medication.', icon: 'medical', color: '#4CD964', unlocked: true },
    { id: '2', title: '3-Day Fire Hot Streak', desc: 'Maintained treatment routine for 3 days straight.', icon: 'flame', color: '#FF9500', unlocked: true },
    { id: '3', title: 'Hydration Master', desc: 'Drank 8 glasses of water in a single day.', icon: 'water', color: '#5AC8FA', unlocked: true },
    { id: '4', title: 'Perfect Week', desc: 'Log all prescriptions for 7 consecutive days.', icon: 'trophy', color: '#FFCC00', unlocked: false },
    { id: '5', title: 'Crisis Defender', desc: 'Tracked daily stats consistently for a whole month.', icon: 'shield-checkmark', color: '#B22222', unlocked: false },
  ];

  const renderBadgeItem = ({ item }) => (
    <View style={[styles.badgeCard, !item.unlocked && styles.badgeCardLocked]}>
      <View style={[styles.iconCircle, { backgroundColor: item.unlocked ? '#1c1c1e' : '#111' }]}>
        <Ionicons 
          name={item.icon} 
          size={32} 
          color={item.unlocked ? item.color : '#333'} 
        />
      </View>
      <View style={styles.badgeInfo}>
        <Text style={[styles.badgeTitle, !item.unlocked && styles.textLocked]}>{item.title}</Text>
        <Text style={styles.badgeDesc}>{item.desc}</Text>
      </View>
      <Ionicons 
        name={item.unlocked ? "checkmark-circle" : "lock-closed"} 
        size={20} 
        color={item.unlocked ? "#4CD964" : "#333"} 
      />
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Achievements</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Summary Level Card */}
      <View style={styles.summaryCard}>
        <View>
          <Text style={styles.levelLabel}>SICKLE Level</Text>
          <Text style={styles.levelNumber}>Level 3</Text>
        </View>
        <View style={styles.statsWrapper}>
          <Text style={styles.statsText}>3 / 5 Badges</Text>
        </View>
      </View>

      {/* Badges FlatList */}
      <FlatList
        data={badges}
        renderItem={renderBadgeItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', paddingTop: 60 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, marginBottom: 20 },
  backButton: { padding: 8 },
  headerTitle: { color: '#fff', fontSize: 22, fontWeight: 'bold', textAlign: 'center', flex: 1, marginRight: 8 },
  summaryCard: { backgroundColor: '#111', marginHorizontal: 16, borderRadius: 16, padding: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: '#222', marginBottom: 24 },
  levelLabel: { color: '#666', fontSize: 13, fontWeight: 'bold', textTransform: 'uppercase' },
  levelNumber: { color: '#fff', fontSize: 28, fontWeight: 'bold', marginTop: 4 },
  statsWrapper: { backgroundColor: '#B22222', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20 },
  statsText: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
  badgeCard: { backgroundColor: '#111', flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 14, marginBottom: 12, borderWidth: 1, borderColor: '#222' },
  badgeCardLocked: { borderColor: '#161616', opacity: 0.6 },
  iconCircle: { width: 55, height: 55, borderRadius: 28, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#222' },
  badgeInfo: { flex: 1, marginLeft: 16, paddingRight: 8 },
  badgeTitle: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  textLocked: { color: '#555' },
  badgeDesc: { color: '#666', fontSize: 13, marginTop: 4, lineHeight: 18 },
});
