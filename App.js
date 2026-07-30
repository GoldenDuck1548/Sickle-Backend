import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';


// 1️⃣ INLINED TRANSLATIONS: No external file needed anymore!
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  'English': {
    translation: {
      chooseLang: "Choose Language",
      selectSubtitle: "Select your preferred interface language to continue setup.",
      continue: "CONTINUE",
      welcome: "Welcome back",
      routine: "Today's Routine",
      managePlan: "Manage Plan",
      crisisAlert: "CRISIS ALERT",
      logout: "Log Out",
      welcomeBack: "Welcome Back",
      createAccount: "Create Account",
      signinSubtitle: "Sign in to continue to SICKLE",
      signupSubtitle: "Fill in the details to get started",
      username: "Username / Preferred Name",
      email: "Email Address",
      password: "Password",
      confirmPassword: "Confirm Password",
      loginBtn: "LOG IN",
      signupBtn: "SIGN UP",
      noAccount: "Don't have an account? ",
      hasAccount: "Already have an account? ",
      saveReminder: "SAVE REMINDER",
      activePlan: "Active Prescription Plan",
      addPrescription: "Add New Prescription"
    }
  },
  'Español': {
    translation: {
      chooseLang: "Seleccionar Idioma",
      selectSubtitle: "Seleccione su idioma de interfaz preferido para continuar.",
      continue: "CONTINUAR",
      welcome: "Bienvenido de nuevo",
      routine: "Rutina de Hoy",
      managePlan: "Gestionar Plan",
      crisisAlert: "ALERTA DE CRISIS",
      logout: "Cerrar Sesión",
      welcomeBack: "Bienvenido de Nuevo",
      createAccount: "Crear Cuenta",
      signinSubtitle: "Inicie sesión para continuar a SICKLE",
      signupSubtitle: "Complete los detalles para comenzar",
      username: "Nombre de usuario / Nombre preferido",
      email: "Correo Electrónico",
      password: "Contraseña",
      confirmPassword: "Confirmar Contraseña",
      loginBtn: "INICIAR SESIÓN",
      signupBtn: "REGISTRARSE",
      noAccount: "¿No tienes una cuenta? ",
      hasAccount: "¿Ya tienes una cuenta? ",
      saveReminder: "GUARDAR RECORDATORIO",
      activePlan: "Plan de Prescripción Activo",
      addPrescription: "Añadir Nueva Prescripción"
    }
  },
  'Français': {
    translation: {
      chooseLang: "Choisir la langue",
      selectSubtitle: "Sélectionnez votre langue d'interface préférée pour continuer.",
      continue: "CONTINUER",
      welcome: "Bon retour",
      routine: "Routine d'aujourd'hui",
      managePlan: "Gérer le Plan",
      crisisAlert: "ALERTE DE CRISE",
      logout: "Se Déconnecter",
      welcomeBack: "Bon Retour",
      createAccount: "Créer un Compte",
      signinSubtitle: "Connectez-vous pour continuer vers SICKLE",
      signupSubtitle: "Remplissez les détails pour commencer",
      username: "Nom d'utilisateur / Nom préféré",
      email: "Adresse E-mail",
      password: "Mot de passe",
      confirmPassword: "Confirmer le mot de passe",
      loginBtn: "CONNEXION",
      signupBtn: "S'INSCRIRE",
      noAccount: "Vous n'avez pas de compte ? ",
      hasAccount: "Vous avez déjà un compte ? ",
      saveReminder: "ENREGISTRER LE RAPPEL",
      activePlan: "Plan de Prescription Actif",
      addPrescription: "Ajouter une Nouvelle Prescription"
    }
  },
  'Kreyòl Ayisyen': {
    translation: {
      chooseLang: "Chwazi Lang",
      selectSubtitle: "Chwazi lang ou prefere pou kontinye konfigirasyon an.",
      continue: "KONTINYE",
      welcome: "Byenveni tounen",
      routine: "Routin Jodi a",
      managePlan: "Manaje Plan",
      crisisAlert: "ALÈT KRIZ",
      logout: "Dekonekte",
      welcomeBack: "Byenveni Tounen",
      createAccount: "Kreye yon Kont",
      signinSubtitle: "Konekte pou kontinye nan SICKLE",
      signupSubtitle: "Ranpli detay yo pou kòmanse",
      username: "Non Itilizatè / Non ou prefere",
      email: "Adrès Imèl",
      password: "Mopas",
      confirmPassword: "Konfime Mopas",
      loginBtn: "KONEKTE",
      signupBtn: "ENSKRI",
      noAccount: "Ou pa gen yon kont? ",
      hasAccount: "Ou deja gen yon kont? ",
      saveReminder: "SOVE RAPÈL YA",
      activePlan: "Plan Preskripsyon Aktif",
      addPrescription: "Ajoute yon nouvo preskripsyon"
    }
  }
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'English',
  interpolation: { escapeValue: false }
});

// 2️⃣ SCREEN IMPORTS
import SplashScreen from './src/screens/SplashScreen';
import LanguageScreen from './src/screens/LanguageScreen';
import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';
import MedicationManagerScreen from './src/screens/MedicationManagerScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import AchievementsScreen from './src/screens/AchievementsScreen'
import AiChatScreen from './src/screens/AiChatScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Language" component={LanguageScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="MedManager" component={MedicationManagerScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="Achievements" component={AchievementsScreen} />
        <Stack.Screen name="AiChat" component={AiChatScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
