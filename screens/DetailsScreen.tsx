/**
 * Ekran Szczegółów (Details).
 * Pokazuje przycisk "wstecz", który wraca na ekran startowy.
 */
import { View, Text, Button } from 'react-native';
//Global sytle
import { globalStyles } from '../styles/global';


type Props = {
  onNavigate: (screen: string) => void;
};

function DetailsScreen({ onNavigate }: Props) {
  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Szczegóły 📄</Text>
      <Text style={globalStyles.text}>To jest drugi ekran aplikacji.</Text>

      <Button title="⬅ Wróć do startu" onPress={() => onNavigate('home')} />
    </View>
  );
}


export default DetailsScreen;