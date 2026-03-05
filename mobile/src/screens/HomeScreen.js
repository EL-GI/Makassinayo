import { View, Text, StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>AI Life Helper</Text>
      <Text style={styles.text}>Ton assistant de vie intelligent.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0c111d', padding: 16 },
  title: { color: '#fff', fontSize: 24, fontWeight: '700' },
  text: { color: '#9ab0e7', marginTop: 8 },
});
