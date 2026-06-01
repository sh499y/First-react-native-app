/**
 * Ekran Profilu (Profile).
 */
import { View, Text, Button, StyleSheet } from 'react-native';

type Props = {
  onNavigate: (screen: string) => void;
};

function ProfileScreen({ onNavigate }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profil 👤</Text>
      <Text style={styles.text}>Tutaj mogłyby być dane użytkownika.</Text>

      <Button title="⬅ Wróć do startu" onPress={() => onNavigate('home')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#222' },
  text: { fontSize: 16, color: '#555', marginBottom: 16 },
});

export default ProfileScreen;