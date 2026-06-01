/**
 * Ekran Szczegółów (Details).
 * Pokazuje przycisk "wstecz", który wraca na ekran startowy.
 */
import { View, Text, Button } from 'react-native';
//Global sytle
import { globalStyles } from '../styles/global';
//Dynamiczne sytle
import { ThemeContext } from '../theme/ThemeContext';
import { useContext } from 'react';

type Props = {
  onNavigate: (screen: string) => void;
};

function DetailsScreen({ onNavigate }: Props) {
  const { theme } = useContext(ThemeContext); // ← „dostrojenie do stacji"

  return (
    <View
      style={[globalStyles.container, { backgroundColor: theme.background }]}
    >
      <Text style={[globalStyles.title, { color: theme.title }]}>
        Szczegóły 📄
      </Text>
      <Text style={[globalStyles.text, { color: theme.text }]}>
        To jest drugi ekran aplikacji.
      </Text>

      <Button title="⬅ Wróć do startu" onPress={() => onNavigate('home')} />
    </View>
  );
}


export default DetailsScreen;