import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function AiChatScreen({ navigation }) {
  const [messages, setMessages] = useState([
    { id: '1', text: "Hello! I am your SICKLE Care AI assistant. How can I help you manage your routine today?", isBot: true }
  ]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);

  // 🛠️ Secure, Crash-Proof Send Message Handler
  const sendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage = { id: Date.now().toString(), text: inputText, isBot: false };
    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/chat', { 
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json' 
        },
        body: JSON.stringify({ 
          message: userMessage.text 
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setMessages(prev => [...prev, { 
          id: Date.now().toString(), 
          text: data.reply || "⚠️ Server connection hiccup. Please try again!", 
          isBot: true 
        }]);
        return;
      }
      
      setMessages(prev => [...prev, { 
        id: Date.now().toString(), 
        text: data.reply, 
        isBot: true 
      }]);

    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { 
        id: Date.now().toString(), 
        text: "🤖 Connection Error: The app couldn't reach your backend on port 5000. Please make sure you ran 'node server.js' in your backend terminal panel!", 
        isBot: true 
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      {/* Header Bar */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>SICKLE AI Assistant</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Messages Stream List */}
      <FlatList
        data={messages}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.chatArea}
        renderItem={({ item }) => (
          <View style={[styles.bubbleWrapper, item.isBot ? styles.botWrapper : styles.userWrapper]}>
            <View style={[styles.bubble, item.isBot ? styles.botBubble : styles.userBubble]}>
              <Text style={styles.bubbleText}>{item.text}</Text>
            </View>
          </View>
        )}
      />

      {loading && <ActivityIndicator size="small" color="#B22222" style={{ marginBottom: 10 }} />}

      {/* Input Tray Footer Bar */}
      <View style={styles.inputTray}>
        <TextInput
          style={styles.input}
          placeholder="Ask anything about your routine..."
          placeholderTextColor="#555"
          value={inputText}
          onChangeText={setInputText}
          multiline
        />
        <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
          <Ionicons name="send" size={18} color="#fff" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', paddingTop: 60 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, marginBottom: 15 },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  chatArea: { paddingHorizontal: 24, paddingBottom: 20 },
  bubbleWrapper: { flexDirection: 'row', marginVertical: 6, width: '100%' },
  botWrapper: { justifyContent: 'flex-start' },
  userWrapper: { justifyContent: 'flex-end' },
  bubble: { maxWidth: '80%', padding: 14, borderRadius: 16 },
  botBubble: { backgroundColor: '#111', borderBottomLeftRadius: 4, borderWidth: 1, borderColor: '#222' },
  userBubble: { backgroundColor: '#B22222', borderBottomRightRadius: 4 },
  bubbleText: { color: '#fff', fontSize: 15, lineHeight: 20 },
  inputTray: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderTopWidth: 1, borderColor: '#111', backgroundColor: '#050505' },
  input: { flex: 1, backgroundColor: '#111', color: '#fff', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10, maxHeight: 100, fontSize: 15, borderWidth: 1, borderColor: '#222' },
  sendBtn: { backgroundColor: '#B22222', width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginLeft: 12 }
});
