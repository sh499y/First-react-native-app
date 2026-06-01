import { createContext } from 'react';
//Dodanie themes do sterownia
import { themes } from '../styles/themes';

// Nazwa motywu = jeden z kluczy obiektu themes: 'light' | 'dark' | 'blue'.
export type ThemeName = keyof typeof themes;

type ThemeContextType = {
  theme: typeof themes.light; // kształt: taki jak jeden motyw
  setThemeName: (name: ThemeName) => void; // przyjmuje tylko 'light'|'dark'|'blue'
};

export const ThemeContext = createContext<ThemeContextType>({
  theme: themes.light, // domyślnie jasny
  setThemeName: () => {}, // pusta funkcja-zaślepka
});
