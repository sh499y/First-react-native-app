# Moja pierwsza aplikacja w React Native

To mój pierwszy projekt w React Native. Nauczyłem się:
- jak działa `useState`
- jak tworzyć i przełączać wiele ekranów w środku aplikacji

## Uruchomienie

```sh
cd /home/shaggy/Documents/android_app/test1
npm install
```

### Android (emulator lub telefon)

W jednym terminalu uruchom Metro:

```sh
npx react-native start
```

W drugim terminalu:

```sh
npx react-native run-android
```

## Debugowanie na telefonie (ADB)

Sprawdź, czy urządzenie jest widoczne:

```sh
adb devices
```

Uruchom aplikację na konkretnym urządzeniu:

```sh
npx react-native run-android --deviceId RF8MB2QG41N
```

Otwórz menu deweloperskie:

```sh
adb shell input keyevent 82
```

Logi na żywo:

```sh
npx react-native log-android
```

