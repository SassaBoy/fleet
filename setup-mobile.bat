@echo off
cd /d "%~dp0mobile"
call npm install
call npx expo install --fix
call npx expo install expo-linear-gradient @expo/vector-icons expo-image-picker expo-document-picker @react-native-community/datetimepicker
call npx expo start -c
