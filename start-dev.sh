#!/bin/bash

echo "========================================"
echo "    Visor de Clima por Ciudad"
echo "========================================"
echo ""
echo "Iniciando servidor de desarrollo..."
echo ""
echo "Opciones disponibles:"
echo "1. Expo Go (dispositivo móvil)"
echo "2. Web (navegador)"
echo "3. Android"
echo "4. iOS"
echo ""
read -p "Selecciona una opción (1-4): " choice

case $choice in
    1)
        echo "Iniciando Expo Go..."
        npx expo start
        ;;
    2)
        echo "Iniciando en navegador web..."
        npx expo start --web
        ;;
    3)
        echo "Iniciando en Android..."
        npx expo start --android
        ;;
    4)
        echo "Iniciando en iOS..."
        npx expo start --ios
        ;;
    *)
        echo "Opción inválida. Iniciando Expo Go por defecto..."
        npx expo start
        ;;
esac
