import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';

export default function SettingsScreen({ navigation }) {
  const { t } = useTranslation();

  // Settings State Flags
  const [remindersEnabled, setRemindersEnabled] = useState(true);
  const [criticalAlerts, setCriticalAlerts] = useState(true);

  const handleLogout = () => {
    Alert.alert(
      t('logout'),
      'Are you sure you want to sign out of SICKLE Care?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Sign Out', 
          style: 'destructive',
          onPress: () => navigation.replace('Login') // 👈 Safely route out
        }
      ]
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
      
      {/* Upper Navigation Header Section */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={{ width: 40 }} /> {/* Layout Balancing spacing block */}
      </View>

      {/* 👤 SECTION 1: ACCOUNT PREFERENCES */}
      <Text style={styles.sectionLabel}>Account</Text>
      <View style={styles.cardGroup}>
        <TouchableOpacity style={styles.settingRow} onPress={() => Alert.alert('Edit Profile', 'Profile updating features coming soon.')}>
          <View style={styles.rowLeft}>
            <Ionicons name="person-outline" size={22} color="#aaa" />
            <Text style={styles.rowText}>Edit Profile</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#444" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingRow} onPress={() => navigation.navigate('Language')}>
          <View style={styles.rowLeft}>
            <Ionicons name="globe-outline" size={22} color="#aaa" />
            <Text style={styles.rowText}>{t('chooseLang')}</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#444" />
        </TouchableOpacity>
      </View>

      {/* 🔔 SECTION 2: NOTIFICATIONS & ALERTS */}
      <Text style={styles.sectionLabel}>Reminders & Safety</Text>
      <View style={styles.cardGroup}>
        <View style={styles.settingRow}>
          <View style={styles.rowLeft}>
            <Ionicons name="notifications-outline" size={22} color="#aaa" />
            <Text style={styles.rowText}>Medication Reminders</Text>
          </View>
          <Switch
            trackColor={{ false: '#222', true: '#B22222' }}
            thumbColor={remindersEnabled ? '#fff' : '#a1a1a1'}
            value={remindersEnabled}
            onValueChange={setRemindersEnabled}
          />
        </View>

        <View style={styles.settingRow}>
          <View style={styles.rowLeft}>
            <Ionicons name="shield-outline" size={22} color="#aaa" />
            <Text style={styles.rowText}>Critical Crisis Alerts</Text>
          </View>
          <Switch
            trackColor={{ false: '#222', true: '#B22222' }}
            thumbColor={criticalAlerts ? '#fff' : '#a1a1a1'}
            value={criticalAlerts}
            onValueChange={setCriticalAlerts}
          />
        </View>

        <TouchableOpacity style={styles.settingRow} onPress={() => Alert.alert('Emergency Dispatch Contacts', 'Add medical contacts or family phone lines here.')}>
          <View style={styles.rowLeft}>
            <Ionicons name="call-outline" size={22} color="#aaa" />
            <Text style={styles.rowText}>Manage Emergency Contacts</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#444" />
        </TouchableOpacity>
      </View>

      {/* 🚪 SECTION 3: SYSTEM ACTIONS */}
      <Text style={styles.sectionLabel}>Application Actions</Text>
      <View style={styles.cardGroup}>
        <TouchableOpacity style={styles.settingRow} onPress={handleLogout}>
          <View style={styles.rowLeft}>
            <Ionicons name="log-out-outline" size={22} color="#B22222" />
            <Text style={[styles.rowText, { color: '#B22222', fontWeight: 'bold' }]}>{t('logout')}</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#B22222" />
        </TouchableOpacity>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', paddingTop: 60 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, marginBottom: 24 },
  backButton: { padding: 8 },
  headerTitle: { color: '#fff', fontSize: 22, fontWeight: 'bold', textAlign: 'center', flex: 1, marginRight: 8 },
  sectionLabel: { color: '#666', fontSize: 13, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1, paddingHorizontal: 24, marginBottom: 8, marginTop: 16 },
  cardGroup: { backgroundColor: '#111', marginHorizontal: 16, borderRadius: 14, borderWidth: 1, borderColor: '#222', overflow: 'hidden', marginBottom: 12 },
  settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, paddingHorizontal: 20, borderBottomWidth: 0.5, borderBottomColor: '#222' },
  rowLeft: { flexDirection: 'row', alignItems: 'center' },
  rowText: { color: '#fff', fontSize: 16, marginLeft: 14, fontWeight: '500' },
});
