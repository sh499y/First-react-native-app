/**
 * Ekran startowy (Home).
 *
 * Każdy ekran to zwykły komponent. Ten komponent dostaje z zewnątrz
 * funkcję "onNavigate" - dzięki niej może powiedzieć aplikacji:
 * "przełącz mnie na inny ekran".
 */
import { View, Text, Button, StyleSheet } from 'react-native';

// "type" opisuje, jakie dane (props) komponent przyjmuje.
// Tutaj: jedna funkcja onNavigate, która bierze nazwę ekranu (string).
type Props = {
  onNavigate: (screen: string) => void;
};

// Wyciągamy onNavigate z propsów od razu w nawiasach ({ ... }) - to "destrukturyzacja".
function HomeScreen({ onNavigate }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ekran startowy 🏠</Text>

      {/* Po kliknięciu wywołujemy onNavigate z nazwą docelowego ekranu */}
      <Button
        title="Przejdź do Szczegółów"
        onPress={() => onNavigate('details')}
      />
      <View style={styles.spacer} />
      <Button
        title="Przejdź do Profilu"
        onPress={() => onNavigate('profile')}
      />
      <View style={styles.spacer} />
      <Button
        title="Przejdź do Ustawien"
        onPress={() => onNavigate('settings')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16, color: '#222' },
  spacer: { height: 8 },
});

export default HomeScreen;