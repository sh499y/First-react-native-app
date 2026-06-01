/**
 Setings
 - planuje zmiana kolou tla oraz tekstu z poziomu settings
 - 3 przykladowe motywy kolorystyczne

 **/

import { View, Text, Button } from 'react-native';
import { useContext } from 'react';
//Global sytle
import { globalStyles } from '../styles/global';
//Kontekst motywu - odbieramy stąd funkcję do zmiany stylu
import { ThemeContext } from '../theme/ThemeContext';

type Props = {
  onNavigate: (screen: string) => void;
};

function SetingsScreen({ onNavigate }: Props) {
  // "Dostrajamy się do stacji" i wyciągamy funkcję zmieniającą motyw.
  const { setThemeName } = useContext(ThemeContext);
  //Stala theme ktora pozwal na zmiane theme
  const { theme } = useContext(ThemeContext); // ← „dostrojenie do stacji"

  return (
    <View
      style={[globalStyles.container, { backgroundColor: theme.background }]}
    >
      <Text style={[globalStyles.title, { color: theme.title }]}>
        Setings ⚙️
      </Text>
      <Text style={[globalStyles.text, { color: theme.text }]}>
        Wybeirz styl dla calej aplikacji
      </Text>

      <View style={globalStyles.row}>
        <Button title="Styl 1" onPress={() => setThemeName('light')} />
        <Button title="Styl 2" onPress={() => setThemeName('dark')} />
        <Button title="Styl 3" onPress={() => setThemeName('blue')} />
      </View>

      <Button title="⬅ Wróć do startu" onPress={() => onNavigate('home')} />
    </View>
  );
}

export default SetingsScreen;