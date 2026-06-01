/**
 Setings
 - planuje zmiana kolou tla oraz tekstu z poziomu settings
 - 3 przykladowe motywy kolorystyczne

 **/

import { View, Text, Button } from 'react-native';
//Global sytle
import { globalStyles } from '../styles/global';

type Props = {
  onNavigate: (screen: string) => void;
};

function SetingsScreen({ onNavigate }: Props) {
  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Setings ⚙️</Text>
      <Text style={globalStyles.text}>Wybeirz styl dla calej aplikacji</Text>

      <View style={globalStyles.row}>
        <Button title={'Styl 1'} />
        <Button title={'Styl 2'} />
        <Button title={'Styl 3'} />
      </View>

      <Button title="⬅ Wróć do startu" onPress={() => onNavigate('home')} />
    </View>
  );
}

export default SetingsScreen;