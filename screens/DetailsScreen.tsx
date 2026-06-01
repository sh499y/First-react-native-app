/**
 * Ekran Szczegółów (Details).
 * Pokazuje przycisk "wstecz", który wraca na ekran startowy.
 */
import { View, Text, Button, StyleSheet } from 'react-native';

type Props = {
  onNavigate: (screen: string) => void;
};

function DetailsScreen({ onNavigate }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Szczegóły 📄</Text>
      <Text style={styles.text}>To jest drugi ekran aplikacji.</Text>

      <Button title="⬅ Wróć do startu" onPress={() => onNavigate('home')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#222' },
  text: { fontSize: 16, color: '#555', marginBottom: 16 },
});

export default DetailsScreen;