# Hoja de Vida — Navegación y Componentes en React Native

**Aprendiz:** Darwin Santiago Pulido Laguna

Aplicación móvil de hoja de vida hecha con **React Native + Expo** para el taller
*"Creando componentes y navegación por pestañas en React Native"* del programa
Análisis y Desarrollo de Software (ADSO) — SENA, CGMLTI.

La app tiene 4 pantallas que se recorren con un menú inferior de pestañas (Bottom Tabs)
con íconos, y usa componentes reutilizables (botones y tarjetas).

## Capturas

| Inicio | Estudios | Experiencia | Hobbies |
|---|---|---|---|
| ![Inicio](docs/capturas/01-inicio.jpg) | ![Estudios](docs/capturas/02-estudios.jpg) | ![Experiencia](docs/capturas/03-experiencia.jpg) | ![Hobbies](docs/capturas/04-hobbies.jpg) |

## Estructura

```
src/
├── app/
│   ├── _layout.tsx        Menú inferior con pestañas e íconos
│   ├── index.tsx          Pantalla 1: Datos Personales
│   ├── estudios.tsx       Pantalla 2: Formación Académica
│   ├── experiencia.tsx    Pantalla 3: Experiencia Laboral
│   └── hobbies.tsx        Pantalla 4: Intereses / Hobbies
└── components/
    ├── MiBoton.tsx             Botón reutilizable (texto, ícono, color, acción)
    ├── TarjetaEstudio.tsx      Tarjeta que se resalta si el estudio está en curso
    ├── TarjetaExperiencia.tsx  Tarjeta de experiencia laboral
    └── TarjetaHobby.tsx        Tarjeta presionable de pasatiempo
```

## Librerías

| Librería | Para qué se usa |
|---|---|
| `expo-router` | Navegación basada en archivos; cada archivo de `src/app` es una pantalla y `_layout.tsx` define las pestañas |
| `react-native-safe-area-context` | Respeta las zonas seguras del teléfono (notch, barra de estado, barra de gestos) |
| `react-native-screens` | Usa vistas nativas para las pantallas, mejora el rendimiento de la navegación |
| `expo-linking` | Maneja enlaces y deep links (lo requiere expo-router) |
| `expo-constants` | Expone información de la app y del dispositivo (lo requiere expo-router) |
| `expo-status-bar` | Controla el estilo de la barra de estado |
| `@expo/vector-icons` | Íconos (Ionicons) para las pestañas, botones y tarjetas |
| `expo-font` | Carga las fuentes de los íconos (dependencia requerida de @expo/vector-icons) |
| `react-dom`, `react-native-web` | Permiten ejecutar la app también en el navegador |

## Cómo ejecutarla

```bash
npm install
npx expo start
```

Escanea el código QR con la app **Expo Go** en el celular (Android o iOS).
Para verla en el navegador: `npx expo start --web`.

## Reto obligatorio

- [x] Insignia "En Curso" como cápsula redondeada con fondo morado y texto blanco
- [x] Los botones de contacto muestran con `Alert.alert` el correo, teléfono, Facebook y repositorios de GitHub
- [x] Al presionar una tarjeta de hobby aparece un `Alert.alert` con detalles del pasatiempo

## Lista de verificación

- [x] La pantalla de inicio tiene ícono y datos personales
- [x] Los estudios "En Curso" se distinguen por su color respecto a los finalizados
- [x] El menú inferior permite cambiar entre las 4 pestañas
- [x] Cada pantalla tiene su propio ícono en el menú inferior
- [ ] El proyecto compila sin errores en Expo Go (probar en el celular)
