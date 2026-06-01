/**
 * Ekran Profilu (Profile).
 */
import { View, Text, Button } from 'react-native';
//Global sytle
import { globalStyles } from '../styles/global';

type Props = {
  onNavigate: (screen: string) => void;
};

function ProfileScreen({ onNavigate }: Props) {
  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Profil 👤</Text>
      <Text style={globalStyles.text}>Tutaj mogłyby być dane użytkownika.</Text>

      <Button title="⬅ Wróć do startu" onPress={() => onNavigate('home')} />
    </View>
  );
}

export default ProfileScreen;