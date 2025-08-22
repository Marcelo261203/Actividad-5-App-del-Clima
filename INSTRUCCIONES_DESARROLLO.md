# Instrucciones de Desarrollo - Visor de Clima por Ciudad

## 🚀 Configuración Inicial

### ¡Sin configuración necesaria!

Esta aplicación utiliza [Open-Meteo](https://open-meteo.com/), una API de clima completamente gratuita que:

- ✅ **No requiere registro** ni creación de cuenta
- ✅ **No necesita API key** ni autenticación
- ✅ **Sin límites estrictos** de uso
- ✅ **Datos meteorológicos precisos** de múltiples fuentes
- ✅ **Completamente gratuita** para uso personal y comercial

¡Simplemente ejecuta la aplicación y funciona inmediatamente!

## 📱 Desarrollo con Expo Go

### Ejecutar en dispositivo móvil:

```bash
npx expo start
```

1. Se abrirá el Metro Bundler en tu navegador
2. Descarga la app "Expo Go" en tu dispositivo móvil
3. Escanea el código QR que aparece en el navegador
4. La app se cargará automáticamente en tu dispositivo

### Ventajas de Expo Go:
- ✅ Desarrollo rápido y en tiempo real
- ✅ Hot reload automático
- ✅ Fácil depuración
- ✅ No requiere configuración adicional

## 🌐 Desarrollo Web

### Ejecutar en navegador:

```bash
npx expo start --web
```

Esto abrirá la aplicación en tu navegador web predeterminado.

### Herramientas de desarrollo web:
- **React Developer Tools**: Instala la extensión en Chrome/Firefox
- **Console del navegador**: Para ver logs y errores
- **Network tab**: Para monitorear las peticiones HTTP

## 🔧 Depuración

### Logs en consola:

La aplicación incluye logs detallados para depuración:

```javascript
console.log('Buscando clima para:', city);
console.log('Respuesta de la API:', response.data);
console.error('Error:', err);
```

### Errores comunes y soluciones:

#### 1. "Ciudad no encontrada"
- **Causa**: El nombre de la ciudad no existe o está mal escrito
- **Solución**: 
  - Verifica la ortografía
  - Intenta usar el nombre en inglés
  - Agrega el país si es necesario (ej: "Madrid, Spain")

#### 2. "Límite de consultas excedido"
- **Causa**: Se han excedido los límites de la API gratuita
- **Solución**: Espera unos minutos antes de hacer otra consulta

### Depuración en Expo Go:

1. **Shake gesture**: Agita tu dispositivo para abrir el menú de desarrollo
2. **Debug Remote JS**: Para depurar en Chrome DevTools
3. **Show Perf Monitor**: Para monitorear el rendimiento
4. **Reload**: Para recargar la aplicación

## 📦 Desarrollo con Capacitor

### Configuración para Android:

```bash
# Construir para web primero
npx expo build:web

# Agregar plataforma Android
npx cap add android

# Sincronizar cambios
npx cap sync

# Abrir en Android Studio
npx cap open android
```

### Configuración para iOS (solo macOS):

```bash
# Construir para web primero
npx expo build:web

# Agregar plataforma iOS
npx cap add ios

# Sincronizar cambios
npx cap sync

# Abrir en Xcode
npx cap open ios
```

## 🧪 Testing

### Probar diferentes ciudades:

Prueba con estas ciudades para verificar el funcionamiento:

- **Ciudades grandes**: "Madrid", "Barcelona", "New York", "London"
- **Ciudades con caracteres especiales**: "São Paulo", "México"
- **Ciudades con espacios**: "San Francisco", "Buenos Aires"
- **Ciudades inexistentes**: "CiudadInexistente123" (para probar errores)

### Verificar diferentes condiciones climáticas:

- **Soleado**: "Madrid" (generalmente soleado)
- **Lluvioso**: "Londres" (generalmente lluvioso)
- **Nevado**: "Moscú" (en invierno)
- **Nublado**: "Seattle"

## 📊 Monitoreo de API

### Límites de la API gratuita:
- **Sin límites estrictos documentados** para Open-Meteo
- **Uso responsable recomendado** (no hacer miles de consultas por segundo)
- **Completamente gratuita** sin restricciones de cuenta

### Ventajas de Open-Meteo:
- No requiere monitoreo de uso
- Sin necesidad de gestionar API keys
- Datos meteorológicos de alta calidad

## 🔄 Actualizaciones y Mejoras

### Estructura modular:
La aplicación está diseñada para ser fácilmente extensible:

- `App.js`: Componente principal
- `config.js`: Configuración centralizada
- `README.md`: Documentación principal

### Posibles mejoras futuras:
- [ ] Pronóstico de 5 días
- [ ] Ubicación automática por GPS
- [ ] Favoritos de ciudades
- [ ] Notificaciones de clima
- [ ] Temas claro/oscuro
- [ ] Múltiples idiomas

## 🆘 Soporte

Si encuentras problemas:

1. **Revisa los logs** en la consola
2. **Prueba con diferentes ciudades**
3. **Revisa tu conexión a internet**
4. **Verifica que Open-Meteo esté disponible**

### Recursos útiles:
- [Documentación de Expo](https://docs.expo.dev/)
- [Documentación de Capacitor](https://capacitorjs.com/docs)
- [API de Open-Meteo](https://open-meteo.com/en/docs)
- [React Native Documentation](https://reactnative.dev/docs/getting-started)

---

**¡Feliz desarrollo! 🌤️**
