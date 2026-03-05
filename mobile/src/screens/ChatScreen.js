import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function ChatScreen() {
  const [message, setMessage] = useState('');
  const [answer, setAnswer] = useState('Réponses IA structurées en temps réel.');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chat IA</Text>
      <Text style={styles.answer}>{answer}</Text>
      <TextInput style={styles.input} value={message} onChangeText={setMessage} placeholder="Écris ton message" placeholderTextColor="#5f739d" />
      <TouchableOpacity style={styles.button} onPress={() => setAnswer(`Plan suggéré pour: ${message}`)}>
        <Text style={styles.buttonText}>Envoyer</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0c111d', padding: 16 },
  title: { color: '#fff', fontSize: 22, fontWeight: '700' },
  answer: { color: '#dbe5ff', marginVertical: 12 },
  input: { borderWidth: 1, borderColor: '#2a3f66', borderRadius: 8, padding: 10, color: '#fff', marginBottom: 10 },
  button: { backgroundColor: '#1e3a8a', padding: 12, borderRadius: 8 },
  buttonText: { color: '#fff', textAlign: 'center' },
});
