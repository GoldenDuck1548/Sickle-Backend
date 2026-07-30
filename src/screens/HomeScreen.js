import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next'; 

export default function HomeScreen({ route, navigation }) {
  const { t } = useTranslation(); 
  const displayName = route.params?.userParam || 'SICKLE Hero';

  const [streakCount, setStreakCount] = useState(5);
  const [streakUnlocked, setStreakUnlocked] = useState(false);

  const [meds, setMeds] = useState([
    { id: '1', name: 'Hydroxyurea', dosage: '500mg', time: '8:00 AM', taken: false },
    { id: '2', name: 'Folic Acid', dosage: '1mg', time: '12:00 PM', taken: false },
    { id: '3', name: 'Penicillin VK', dosage: '250mg', time: '8:00 PM', taken: false },
  ]);

  const toggleMedication = (id) => {
    const updatedMeds = meds.map((med) => {
      if (med.id === id) { return { ...med, taken: !med.taken }; }
      return med;
    });
    setMeds(updatedMeds);

    const allTaken = updatedMeds.every((med) => med.taken === true);

    if (allTaken && !streakUnlocked) {
      setStreakUnlocked(true);
      setStreakCount(streakCount + 1);
      Alert.alert('Streak Extended! 🔥', 'Amazing job! You logged all medications and kept your streak alive!');
    } else if (!allTaken && streakUnlocked) {
      setStreakUnlocked(false);
      setStreakCount(streakCount - 1);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* Header Bar with New Settings Gear Button */}
      <View style={styles.header}>
        <View style={{ flex: 1, paddingRight: 10 }}>
          <Text style={styles.welcomeText}>{t('welcome')},</Text>
          <Text style={styles.usernameText} numberOfLines={1}>{displayName}</Text>
        </View>
        
        <View style={styles.rightHeaderControls}>
  {/* 🔥 Clean Single Streak Widget */}
  <TouchableOpacity 
    style={[styles.streakWidget, streakUnlocked && styles.streakWidgetActive]}
    onPress={() => navigation.navigate('Achievements')}
  >
    <Ionicons 
      name="flame" 
      size={22} 
      color={streakUnlocked ? '#FF8C00' : '#444'} 
    />
    <Text style={[styles.streakNumber, streakUnlocked && styles.streakNumberActive]}>
      {streakCount}
    </Text>
  </TouchableOpacity>
          {/* 🤖 AI Assistant Trigger Button */}
  <TouchableOpacity style={styles.settingsButton} onPress={() => navigation.navigate('AiChat')}>
    <Ionicons name="chatbubble-ellipses-outline" size={24} color="#fff" />
  </TouchableOpacity>
          
          {/* ⚙️ New Settings Trigger Button */}
          <TouchableOpacity style={styles.settingsButton} onPress={() => navigation.navigate('Settings')}>
            <Ionicons name="settings-outline" size={24} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={[styles.streakBanner, streakUnlocked && styles.streakBannerActive]}>
        <Ionicons name={streakUnlocked ? "sparkles" : "hourglass-outline"} size={24} color={streakUnlocked ? "#FFCC00" : "#aaa"} />
        <Text style={styles.streakBannerText}>
          {streakUnlocked 
            ? "Daily streak protected! See you tomorrow to keep the flame alive!"
            : "Complete your medication checklist to protect your hot streak today!"}
        </Text>
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, marginBottom: 12 }}>
        <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>{t('routine')}</Text>
        <TouchableOpacity 
          style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#111', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, borderWidth: 1, borderColor: '#222' }}
          onPress={() => navigation.navigate('MedManager')}
        >
          <Ionicons name="create-outline" size={14} color="#B22222" />
          <Text style={{ color: '#fff', fontSize: 13, fontWeight: '600', marginLeft: 6 }}>{t('managePlan')}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.medsContainer}>
        {meds.map((item) => (
          <TouchableOpacity key={item.id} style={[styles.medCard, item.taken && styles.medCardCompleted]} onPress={() => toggleMedication(item.id)} activeOpacity={0.8}>
            <View style={styles.medCardLeft}>
              <View style={[styles.checkCircle, item.taken && styles.checkCircleChecked]}>
                {item.taken && <Ionicons name="checkmark" size={16} color="#fff" />}
              </View>
              <View>
                <Text style={[styles.medName, item.taken && styles.textCrossedOut]}>{item.name}</Text>
                <Text style={styles.medDetails}>{item.dosage} • {item.time}</Text>
              </View>
            </View>
            <Ionicons name={item.taken ? "medical" : "medical-outline"} size={24} color={item.taken ? "#B22222" : "#333"} />
          </TouchableOpacity>
        ))}
      </View>

      {/* Clean Bottom Footer Section (Logout is completely removed) */}
      <View style={styles.footerActions}>
        <TouchableOpacity style={styles.emergencyButton} onPress={() => Alert.alert('Crisis Alert', 'Emergency contact dispatch simulated.')}>
          <Ionicons name="alert-circle" size={20} color="#fff" />
          <Text style={styles.emergencyText}>{t('crisisAlert')}</Text>
        </TouchableOpacity>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', paddingTop: 60 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, marginBottom: 20 },
  rightHeaderControls: { flexDirection: 'row', alignItems: 'center' },
  settingsButton: { padding: 6, marginLeft: 12, backgroundColor: '#111', borderRadius: 10, borderWidth: 1, borderColor: '#222' },
  welcomeText: { color: '#666', fontSize: 16 },
  usernameText: { color: '#fff', fontSize: 26, fontWeight: 'bold' },
  streakWidget: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#111', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, borderWidth: 1, borderColor: '#222' },
  streakWidgetActive: { borderColor: '#FF8C00', backgroundColor: '#1a0f00' },
  streakNumber: { color: '#444', fontSize: 16, fontWeight: 'bold', marginLeft: 4 },
  streakNumberActive: { color: '#FF8C00' },
  streakBanner: { backgroundColor: '#111', marginHorizontal: 24, borderRadius: 14, padding: 16, flexDirection: 'row', alignItems: 'center', marginBottom: 24, borderWidth: 1, borderColor: '#222' },
  streakBannerActive: { borderColor: '#FF8C00', backgroundColor: '#0d0d0d' },
  streakBannerText: { color: '#aaa', fontSize: 14, flex: 1, marginLeft: 12, lineHeight: 18 },
  medsContainer: { paddingHorizontal: 24 },
  medCard: { backgroundColor: '#111', borderRadius: 12, padding: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12, borderWidth: 1, borderColor: '#222' },
  medCardCompleted: { borderColor: '#B22222', backgroundColor: '#0a0303' },
  medCardLeft: { flexDirection: 'row', alignItems: 'center' },
  checkCircle: { width: 26, height: 26, borderRadius: 13, borderWidth: 2, borderColor: '#444', justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  checkCircleChecked: { borderColor: '#B22222', backgroundColor: '#B22222' },
  medName: { color: '#fff', fontSize: 16, fontWeight: '600' },
  textCrossedOut: { color: '#555', textDecorationLine: 'line-through' },
  medDetails: { color: '#666', fontSize: 13, marginTop: 2 },
  footerActions: { paddingHorizontal: 24, marginTop: 20, paddingBottom: 40, alignItems: 'center' },
  emergencyButton: { backgroundColor: '#B22222', paddingVertical: 14, width: '100%', borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  emergencyText: { color: '#fff', fontWeight: 'bold', marginLeft: 6, fontSize: 15 },
});
