/**
 * Ekran startowy (Home).
 *
 * Każdy ekran to zwykły komponent. Ten komponent dostaje z zewnątrz
 * funkcję "onNavigate" - dzięki niej może powiedzieć aplikacji:
 * "przełącz mnie na inny ekran".
 */
import { View, Text, Button } from 'react-native';

//Sytle
import { globalStyles } from '../styles/global';


// "type" opisuje, jakie dane (props) komponent przyjmuje.
// Tutaj: jedna funkcja onNavigate, która bierze nazwę ekranu (string).
type Props = {
  onNavigate: (screen: string) => void;
};

// Wyciągamy onNavigate z propsów od razu w nawiasach ({ ... }) - to "destrukturyzacja".
function HomeScreen({ onNavigate }: Props) {
  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Ekran startowy 🏠</Text>

      {/* Po kliknięciu wywołujemy onNavigate z nazwą docelowego ekranu */}
      <Button
        title="Przejdź do Szczegółów"
        onPress={() => onNavigate('details')}
      />
      <View style={globalStyles.spacer} />
      <Button
        title="Przejdź do Profilu"
        onPress={() => onNavigate('profile')}
      />
      <View style={globalStyles.spacer} />
      <Button
        title="Przejdź do Ustawien"
        onPress={() => onNavigate('settings')}
      />
    </View>
  );
}
export default HomeScreen;