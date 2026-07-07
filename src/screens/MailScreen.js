
import React from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';

export default function MailScreen({ emails, setEmails, handleSendNewsletter, currentNewsCount }) {
  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      <View style={styles.card}>
        <Text style={styles.heading}>📧 Broadcast AI Digest</Text>
        <Text style={styles.subtext}>
          Currently loaded bundle contains <Text style={styles.highlight}>{currentNewsCount}</Text> curated stories.
        </Text>
        
        <Text style={styles.inputLabel}>Recipient Emails</Text>
        <TextInput 
          style={styles.textInput}
          placeholder="e.g. xyz@example.com, test@news.com"
          placeholderTextColor="#64748b"
          value={emails}
          onChangeText={setEmails}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />
        
        <TouchableOpacity style={styles.btn} onPress={handleSendNewsletter}>
          <Text style={styles.btnText}>📩 Dispatch Newsletter</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a', padding: 16, justifyContent: 'flex-start' },
  card: { backgroundColor: '#1e293b', padding: 20, borderRadius: 16, borderWidth: 1, borderColor: '#334155', marginTop: 8, elevation: 2 },
  heading: { color: '#f8fafc', fontSize: 18, fontWeight: 'bold', marginBottom: 6 },
  subtext: { color: '#94a3b8', fontSize: 13, marginBottom: 24, lineHeight: 18 },
  highlight: { color: '#38bdf8', fontWeight: 'bold' },
  inputLabel: { color: '#cbd5e1', fontSize: 14, fontWeight: '600', marginBottom: 8 },
  textInput: { backgroundColor: '#0f172a', color: '#f8fafc', padding: 14, borderRadius: 12, marginBottom: 20, borderWidth: 1, borderColor: '#334155', fontSize: 15 },
  btn: { backgroundColor: '#2563eb', padding: 15, borderRadius: 12, alignItems: 'center', elevation: 1 },
  btnText: { color: '#ffffff', fontWeight: 'bold', fontSize: 15, letterSpacing: 0.3 }
});