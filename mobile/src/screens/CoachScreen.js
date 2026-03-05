import { View, Text, StyleSheet } from 'react-native';

export default function CoachScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>AI Coach</Text>
      <Text style={styles.text}>Business • Carrière • Motivation • Apprentissage</Text>
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, backgroundColor: '#0c111d', padding: 16 }, title: { color: '#fff', fontSize: 22 }, text: { color: '#9ab0e7', marginTop: 8 } });
