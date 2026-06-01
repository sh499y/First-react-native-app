/**
 * Główny komponent aplikacji.
 *
 * Jego jedyne zadanie: pamiętać, który ekran jest teraz aktywny,
 * i wyświetlić odpowiedni komponent. To nasza "ręczna nawigacja".
 *
 * @format
 */

// useState to "hook" Reacta - pozwala komponentowi PAMIĘTAĆ jakąś wartość
// pomiędzy odświeżeniami ekranu. Gdy zmienimy tę wartość, React sam
// przerysowuje to, co widać.
import { useState } from 'react';
import { StyleSheet } from 'react-native';
// Nowsza, zalecana wersja SafeAreaView - z osobnej biblioteki.
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
//Styl z settings
import { themes } from './styles/themes';
import { ThemeContext } from './theme/ThemeContext';



// Importujemy nasze trzy ekrany z osobnych plików.
import HomeScreen from './screens/HomeScreen';
import DetailsScreen from './screens/DetailsScreen';
import ProfileScreen from './screens/ProfileScreen';
import SetingsScreen from './screens/SetingsScreen';

function App() {
  // screen  = aktualna wartość (która podstrona).
  // setScreen = funkcja, którą zmieniamy tę wartość.
  // 'home'  = wartość początkowa (startujemy na ekranie domowym).
  const [screen, setScreen] = useState('home');

  const [themeName, setThemeName] = useState<keyof typeof themes>('light');
  const value = { theme: themes[themeName], setThemeName };

  // Funkcja pomocnicza: wybiera, który komponent zwrócić,
  // na podstawie zmiennej "screen".
  function renderScreen() {
    if (screen === 'details') {
      return <DetailsScreen onNavigate={setScreen} />;
    }
    if (screen === 'profile') {
      return <ProfileScreen onNavigate={setScreen} />;
    }
    if (screen === 'settings') {
      return <SetingsScreen onNavigate={setScreen} />
    }
    // domyślnie pokazujemy ekran startowy
    return <HomeScreen onNavigate={setScreen} />;
  }

  // SafeAreaProvider musi owijać całą aplikację (raz, na samej górze).
  // SafeAreaView dba, by treść nie chowała się pod "wcięciem" ekranu
  // (notch, pasek systemowy). renderScreen() wstawia wybrany ekran.
  return (
    <ThemeContext.Provider value={value}>
      <SafeAreaProvider>
        <SafeAreaView style={styles.root}>{renderScreen()}</SafeAreaView>
      </SafeAreaProvider>
    </ThemeContext.Provider>

  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});

export default App;