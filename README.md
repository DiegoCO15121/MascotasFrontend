# Mascotas — App móvil

App móvil para publicar mascotas perdidas y en adopción, comentar publicaciones y gestionar solicitudes de adopción. Hecha con **Expo / React Native** y una arquitectura por capas (dominio, aplicación, infraestructura, presentación).

## Funcionalidades

- Registro, inicio de sesión y confirmación de correo con código OTP.
- Feed de mascotas perdidas y en adopción con filtros y mapa.
- Crear, editar y eliminar publicaciones con fotos y ubicación.
- Comentarios con respuestas anidadas.
- Solicitudes de adopción por pasos y seguimiento de su estado.
- Notificaciones push.
- Modo claro / oscuro (botón en el encabezado, se guarda entre sesiones).

## Stack

| Área | Tecnología |
| --- | --- |
| App | Expo 54, React Native 0.81, Expo Router |
| UI | NativeWind (Tailwind CSS), gluestack-ui |
| Datos | Apollo Client (GraphQL), Axios (REST), TanStack Query |
| Estado | Zustand |
| Formularios y validación | React Hook Form, Zod |
| Mapas | react-native-maps, Google Maps API |

## Estructura

```
src/
├── app/             # Rutas (Expo Router)
├── domain/          # Entidades, contratos de repositorios, value objects
├── application/     # Casos de uso
├── infrastructure/  # Implementaciones REST / GraphQL, validación de respuestas
├── presentation/    # Pantallas, componentes y hooks por funcionalidad
├── core/            # Providers, cliente Apollo, contenedor de dependencias
├── shared/          # UI y utilidades reutilizables
└── store/           # Estado global (sesión, tema)
```

## Cómo correrlo

Requiere Node 20+ y el backend del proyecto corriendo.

```bash
npm install
cp .env.example .env   # y llena tus valores
npx expo start
```

La app usa módulos nativos (mapas, notificaciones), así que se recomienda un [development build](https://docs.expo.dev/develop/development-builds/introduction/) en lugar de Expo Go.

Para Android también necesitas tu propio `google-services.json` de Firebase en la raíz.

## Scripts

| Comando | Qué hace |
| --- | --- |
| `npm start` | Inicia el servidor de desarrollo |
| `npm run android` / `npm run ios` | Compila y abre la app nativa |
| `npm test` | Corre las pruebas unitarias |
| `npm run lint` | Revisa el código con ESLint |
