import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Notifications from 'expo-notifications';

// Configure how notifications behave when the app is active/foregrounded
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function MedicationManagerScreen({ navigation }) {
  const [medName, setMedName] = useState('');
  const [dosage, setDosage] = useState('');
  const [reminderTime, setReminderTime] = useState(''); // Simple text format e.g. "08:00 AM"

  // Hardcoded default meds list that can be updated dynamically
  const [myMeds, setMyMeds] = useState([
    { id: '1', name: 'Hydroxyurea', dosage: '500mg', time: '8:00 AM' },
    { id: '2', name: 'Folic Acid', dosage: '1mg', time: '12:00 PM' },
  ]);

  // Request system notification permissions on layout mount
  useEffect(() => {
    async function requestPermissions() {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Please enable notifications in system settings to receive medicine alerts.');
      }
    }
    requestPermissions();
  }, []);

  // Schedule a local test push notification (fires 5 seconds after adding a med)
  const scheduleMedNotification = async (name, dose) => {
    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: `💊 Time for your ${name}!`,
          body: `Don't break your streak! Take your ${dose} dose now.`,
          sound: Platform.OS === 'ios' ? true : undefined,
        },
        trigger: { seconds: 5 }, // Fires after 5 seconds as a real working demonstration
      });
    } catch (error) {
      console.log("Notification scheduling failed:", error);
    }
  };

  const handleAddMedication = () => {
    if (!medName || !dosage || !reminderTime) {
      Alert.alert('Missing Info', 'Please fill out all medication tracking input boxes.');
      return;
    }

    const newMed = {
      id: Date.now().toString(),
      name: medName,
      dosage: dosage,
      time: reminderTime,
    };

    setMyMeds([...myMeds, newMed]);
    scheduleMedNotification(medName, dosage); // Trigger notification queue

    Alert.alert(
      'Medication Added! 🔔',
      `A reminder notification for ${medName} has been queued up.`
    );

    // Clear input fields
    setMedName('');
    setDosage('');
    setReminderTime('');
  };

  const handleDeleteMedication = (id, name) => {
    const filteredMeds = myMeds.filter(med => med.id !== id);
    setMyMeds(filteredMeds);
    Alert.alert('Removed', `${name} has been deleted from your treatment routine.`);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Medication Manager</Text>
        <View style={{ width: 24 }} /> {/* Balancing placeholder block */}
      </View>

      {/* Input Form Box Container */}
      <View style={styles.formContainer}>
        <Text style={styles.sectionLabel}>Add New Prescription</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Medication Name (e.g., Penicillin)"
          placeholderTextColor="#555"
          value={medName}
          onChangeText={setMedName}
        />
        <TextInput
          style={styles.input}
          placeholder="Dosage Amt (e.g., 250mg or 1 pill)"
          placeholderTextColor="#555"
          value={dosage}
          onChangeText={setDosage}
        />
        <TextInput
          style={styles.input}
          placeholder="Reminder Target Time (e.g., 08:00 PM)"
          placeholderTextColor="#555"
          value={reminderTime}
          onChangeText={setReminderTime}
        />

        <TouchableOpacity style={styles.addButton} onPress={handleAddMedication}>
          <Ionicons name="add-circle-outline" size={20} color="#fff" />
          <Text style={styles.addButtonText}>SAVE REMINDER</Text>
        </TouchableOpacity>
      </View>

      {/* Active Medications Array List Layout */}
      <Text style={styles.sectionTitle}>Active Prescription Plan</Text>
      <View style={styles.listWrapper}>
        {myMeds.length === 0 ? (
          <Text style={styles.emptyText}>No medications tracked yet. Add one above!</Text>
        ) : (
          myMeds.map(item => (
            <View key={item.id} style={styles.medCard}>
              <View style={styles.medInfo}>
                <Ionicons name="medical" size={22} color="#B22222" style={styles.medIcon} />
                <View>
                  <Text style={styles.medName}>{item.name}</Text>
                  <Text style={styles.medDetails}>{item.dosage} • Alerts at {item.time}</Text>
                </View>
              </View>
              <TouchableOpacity onPress={() => handleDeleteMedication(item.id, item.name)} style={styles.deleteBtn}>
                <Ionicons name="trash-outline" size={20} color="#FF3B30" />
              </TouchableOpacity>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', paddingTop: 60 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, marginBottom: 24 },
  headerTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  formContainer: { backgroundColor: '#111', marginHorizontal: 24, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: '#222', marginBottom: 28 },
  sectionLabel: { color: '#fff', fontSize: 16, fontWeight: 'bold', marginBottom: 16 },
  input: { backgroundColor: '#000', color: '#fff', height: 50, borderRadius: 8, paddingHorizontal: 16, marginBottom: 12, borderWidth: 1, borderColor: '#222', fontSize: 15 },
  addButton: { backgroundColor: '#B22222', height: 50, borderRadius: 8, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 8 },
  addButtonText: { color: '#fff', fontSize: 14, fontWeight: 'bold', marginLeft: 8, letterSpacing: 0.5 },
  sectionTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold', paddingHorizontal: 24, marginBottom: 14 },
  listWrapper: { paddingHorizontal: 24 },
  medCard: { backgroundColor: '#111', borderRadius: 12, padding: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12, borderWidth: 1, borderColor: '#222' },
  medInfo: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  medIcon: { marginRight: 16 },
  medName: { color: '#fff', fontSize: 16, fontWeight: '600' },
  medDetails: { color: '#666', fontSize: 13, marginTop: 3 },
  deleteBtn: { padding: 8 },
  emptyText: { color: '#444', textAlign: 'center', fontSize: 14, marginTop: 10 }
});
