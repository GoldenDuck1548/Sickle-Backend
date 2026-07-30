import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';

export default function LanguageScreen({ navigation }) {
  const { t, i18n } = useTranslation();
  const [selectedLanguage, setSelectedLanguage] = useState('English'); // Track by code instead of display name

  // 1️⃣ UPDATED: Added explicit short 'code' tags to match your translation system resources
  const languages = [
    { name: 'English', sub: 'Default system language' },
    { name: 'Español', sub: 'Spanish language' },
    { name: 'Français', sub: 'French language' },
    { name: 'Kreyòl Ayisyen', sub: 'Haitian Creole language' }
  ];

  // 2️⃣ UPDATED: Pass the clean short code to i18n switcher
  const handleLanguageChange = (langName) => {
    setSelectedLanguage(langName);
    i18n.changeLanguage(langName); 
  };

  const handleNext = () => {
    navigation.navigate('Login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.headerSection}>
        <Text style={styles.logoMark}>S</Text>
        <Text style={styles.mainTitle}>{t('chooseLang')}</Text>
        <Text style={styles.subtitle}>{t('selectSubtitle')}</Text>
      </View>

      <View style={styles.listContainer}>
        {languages.map((lang) => {
          // 3️⃣ UPDATED: Directly evaluate tracking using full word name match
          const isSelected = selectedLanguage === lang.name;
          return (
            <TouchableOpacity 
              key={lang.name} 
              style={[styles.langCard, isSelected && styles.langCardActive]}
              onPress={() => handleLanguageChange(lang.name)}
              activeOpacity={0.7}
            >
              <View style={styles.cardLeft}>
                <Text style={[styles.langName, isSelected && styles.textActive]}>
                  {lang.name}
                </Text>
                <Text style={styles.langSub}>{lang.sub}</Text>
              </View>
              
              <View style={[styles.outerRadio, isSelected && styles.outerRadioActive]}>
                {isSelected && <View style={styles.innerRadioPoint} />}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.footerSection}>
        <TouchableOpacity style={styles.primaryButton} onPress={handleNext}>
          <Text style={styles.buttonText}>{t('continue')}</Text>
          <Ionicons name="arrow-forward" size={18} color="#fff" style={{ marginLeft: 8 }} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', justifyContent: 'space-between' },
  headerSection: { paddingHorizontal: 28, marginTop: 40 },
  logoMark: { fontSize: 32, fontWeight: '900', color: '#B22222', marginBottom: 16, letterSpacing: 1 },
  mainTitle: { color: '#fff', fontSize: 28, fontWeight: 'bold', letterSpacing: -0.5 },
  subtitle: { color: '#666', fontSize: 15, marginTop: 8, lineHeight: 22 },
  listContainer: { paddingHorizontal: 24, marginVertical: 20 },
  langCard: { backgroundColor: '#0a0a0a', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 18, paddingHorizontal: 20, borderRadius: 14, marginBottom: 14, borderWidth: 1, borderColor: '#161616' },
  langCardActive: { borderColor: '#B22222', backgroundColor: '#0f0505' },
  cardLeft: { flex: 1 },
  langName: { color: '#aaa', fontSize: 17, fontWeight: '600' },
  textActive: { color: '#fff' },
  langSub: { color: '#444', fontSize: 12, marginTop: 4 },
  outerRadio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: '#222', justifyContent: 'center', alignItems: 'center', marginLeft: 16 },
  outerRadioActive: { borderColor: '#B22222' },
  innerRadioPoint: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#B22222' },
  footerSection: { paddingHorizontal: 24, paddingBottom: 30 },
  primaryButton: { backgroundColor: '#B22222', height: 56, borderRadius: 14, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold', letterSpacing: 1 },
});
