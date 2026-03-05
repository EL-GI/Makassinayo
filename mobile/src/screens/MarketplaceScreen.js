import { View, Text, StyleSheet } from 'react-native';

export default function MarketplaceScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Marketplace</Text>
      <Text style={styles.text}>Vendre services, trouver freelances, apprendre compétences.</Text>
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, backgroundColor: '#0c111d', padding: 16 }, title: { color: '#fff', fontSize: 22 }, text: { color: '#9ab0e7', marginTop: 8 } });
