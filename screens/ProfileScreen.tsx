/**
 * Ekran Profilu (Profile).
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

function ProfileScreen({ onNavigate }: Props) {
  const { theme } = useContext(ThemeContext); // ← „dostrojenie do stacji"

  return (
    <View
      style={[globalStyles.container, { backgroundColor: theme.background }]}
    >
      <Text style={[globalStyles.title, { color: theme.title }]}>
        Profil 👤
      </Text>
      <Text style={[globalStyles.text, { color: theme.text }]}>
        Tutaj mogłyby być dane użytkownika.
      </Text>

      <Button title="⬅ Wróć do startu" onPress={() => onNavigate('home')} />
    </View>
  );
}

export default ProfileScreen;