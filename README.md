# Visor de Clima por Ciudad

Una aplicación móvil híbrida desarrollada con React Native, Expo Go y Capacitor que permite consultar el clima actual de cualquier ciudad utilizando la API gratuita de Open-Meteo.

## 🚀 Características

- **Interfaz moderna y responsiva**: Diseño limpio y fácil de usar
- **Búsqueda por ciudad**: Ingresa el nombre de cualquier ciudad del mundo
- **Información detallada del clima**: 
  - Temperatura actual
  - Sensación térmica
  - Humedad
  - Presión atmosférica
  - Velocidad del viento
  - Descripción del clima
- **Iconos del clima**: Emojis que representan las condiciones climáticas
- **Manejo de errores**: Mensajes informativos para errores de red o ciudades no encontradas
- **Soporte multiplataforma**: Funciona en iOS, Android y Web

## 📱 Tecnologías Utilizadas

- **React Native**: Framework para desarrollo móvil
- **Expo Go**: Plataforma para desarrollo y pruebas rápidas
- **Capacitor**: Para crear aplicaciones híbridas nativas
- **Axios**: Cliente HTTP para peticiones a la API
- **Open-Meteo API**: Servicio gratuito de datos meteorológicos (sin necesidad de API key)

## 🛠️ Instalación y Configuración

### Prerrequisitos

- Node.js (versión 14 o superior)
- npm o yarn
- Expo CLI
- Expo Go app en tu dispositivo móvil

### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd AppClima
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. ¡Sin configuración adicional necesaria!

Esta aplicación utiliza Open-Meteo, una API completamente gratuita que no requiere registro ni API key. ¡Simplemente ejecuta la aplicación y funciona!

### 4. Ejecutar la aplicación

#### Para desarrollo con Expo Go:

```bash
npx expo start
```

Esto abrirá el Metro Bundler en tu navegador. Escanea el código QR con la app Expo Go en tu dispositivo móvil.

#### Para desarrollo web:

```bash
npx expo start --web
```

#### Para desarrollo con Capacitor:

```bash
# Construir para web
npx expo build:web

# Agregar plataformas nativas
npx cap add android
npx cap add ios

# Sincronizar cambios
npx cap sync

# Abrir en Android Studio
npx cap open android

# Abrir en Xcode (solo macOS)
npx cap open ios
```

## 📋 Uso de la Aplicación

1. **Abrir la aplicación** en tu dispositivo o navegador
2. **Ingresar el nombre de una ciudad** en el campo de texto
3. **Presionar "Buscar"** o la tecla Enter
4. **Ver los resultados** del clima actual de la ciudad

### Información mostrada:

- **Ciudad y país**: Nombre de la ciudad y código del país
- **Temperatura**: Temperatura actual en grados Celsius
- **Icono del clima**: Emoji representativo de las condiciones
- **Descripción**: Descripción textual del clima
- **Detalles adicionales**:
  - Sensación térmica
  - Humedad relativa
  - Presión atmosférica
  - Velocidad del viento

## 🔧 Estructura del Proyecto

```
AppClima/
├── App.js                 # Componente principal de la aplicación
├── app.json              # Configuración de Expo
├── capacitor.config.json # Configuración de Capacitor
├── package.json          # Dependencias del proyecto
├── assets/               # Recursos estáticos
└── README.md            # Este archivo
```

## 🐛 Solución de Problemas

### Error "Ciudad no encontrada"
- Verifica que el nombre de la ciudad esté escrito correctamente
- Intenta usar el nombre en inglés si no funciona en español
- Algunas ciudades pueden requerir especificar el país

### Error de conexión a la API
- Open-Meteo es una API gratuita sin necesidad de autenticación
- Si hay errores, verifica tu conexión a internet
- La API tiene límites muy generosos (sin restricciones estrictas)

### Problemas de conexión
- Verifica tu conexión a internet
- Asegúrate de que no haya restricciones de firewall
- Intenta nuevamente en unos minutos

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor, abre un issue o un pull request para sugerir mejoras.

## 📞 Soporte

Si tienes problemas o preguntas:

1. Revisa la documentación de [Expo](https://docs.expo.dev/)
2. Consulta la documentación de [Capacitor](https://capacitorjs.com/docs)
3. Revisa la documentación de [Open-Meteo API](https://open-meteo.com/en/docs)

---

**Desarrollado con ❤️ usando React Native, Expo Go y Capacitor**
