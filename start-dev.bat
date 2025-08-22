@echo off
echo ========================================
echo    Visor de Clima por Ciudad
echo ========================================
echo.
echo Iniciando servidor de desarrollo...
echo.
echo Opciones disponibles:
echo 1. Expo Go (dispositivo móvil)
echo 2. Web (navegador)
echo 3. Android
echo 4. iOS
echo.
set /p choice="Selecciona una opción (1-4): "

if "%choice%"=="1" (
    echo Iniciando Expo Go...
    npx expo start
) else if "%choice%"=="2" (
    echo Iniciando en navegador web...
    npx expo start --web
) else if "%choice%"=="3" (
    echo Iniciando en Android...
    npx expo start --android
) else if "%choice%"=="4" (
    echo Iniciando en iOS...
    npx expo start --ios
) else (
    echo Opción inválida. Iniciando Expo Go por defecto...
    npx expo start
)

pause
