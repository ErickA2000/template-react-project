# Template React Project

Un template completo de React con TypeScript, Vite y una arquitectura modular escalable diseñada para aplicaciones empresariales.

## 🚀 Características

- ⚡ **Vite** para desarrollo y construcción ultra-rápida
- 🔷 **TypeScript** para tipado estático
- 🎯 **React 19** con hooks modernos
- 🌐 **Internacionalización** con i18next
- 🛣️ **React Router** para navegación
- 🎨 **ESLint & Prettier** para calidad de código
- 📦 **Arquitectura modular** escalable
- 🔄 **Context API** para manejo de estado global
- 🎭 **Lazy loading** para optimización
- 📱 **Componentes reutilizables**

## 🛠️ Tecnologías

### Core
- **React** ^19.1.1
- **TypeScript** ~5.8.3
- **Vite** ^7.1.7

### Routing & State
- **React Router DOM** ^7.9.3
- **Context API** para estado global

### Internacionalización
- **i18next** ^25.5.2
- **react-i18next** ^16.0.0
- **i18next-browser-languagedetector** ^8.2.0

### Desarrollo
- **ESLint** ^9.36.0
- **Prettier** ^3.6.2
- **TypeScript ESLint** ^8.44.0

## 📦 Instalación

```bash
# Clonar el repositorio
git clone <repository-url>

# Instalar dependencias
npm install

# Iniciar el servidor de desarrollo
npm run dev
```

## 🏗️ Estructura del Proyecto

```
src/
├── core/                          # Funcionalidades básicas
│   ├── components/               # Componentes reutilizables
│   │   ├── header/              # Componente de encabezado
│   │   ├── loading/             # Indicador de carga
│   │   ├── loadingBackdrop/     # Backdrop de carga
│   │   ├── sidebar/             # Barra lateral
│   │   └── snackBar/            # Notificaciones
│   ├── constants/               # Constantes globales
│   │   └── apis.ts              # URLs y configuración de APIs
│   ├── context/                 # Context API
│   │   └── global.context.ts    # Contexto global
│   ├── hooks/                   # Hooks personalizados
│   │   ├── useGlobalContext.hook.ts  # Hook para contexto global
│   │   └── useRequest.hook.ts   # Hook para peticiones HTTP
│   ├── layouts/                 # Layouts de página
│   │   └── dashboardLayout/     # Layout del dashboard
│   ├── locales/                 # Internacionalización
│   │   ├── en/                  # Traducciones en inglés
│   │   └── es/                  # Traducciones en español
│   ├── providers/               # Providers de contexto
│   │   └── global.provider.tsx  # Proveedor global
│   ├── router/                  # Configuración de rutas
│   ├── services/                # Servicios externos
│   ├── styles/                  # Estilos globales
│   ├── types/                   # Tipos TypeScript
│   └── utils/                   # Utilidades
└── modules/                      # Módulos de la aplicación
    ├── chat/                    # Módulo de chat
    ├── connections/             # Módulo de conexiones
    ├── dashboard/               # Módulo del dashboard
    ├── databases/               # Módulo de bases de datos
    │   ├── components/          # Componentes específicos
    │   ├── hooks/               # Hooks del módulo
    │   │   └── useFetchData.hook.ts
    │   ├── pages/               # Páginas del módulo
    │   ├── services/            # Servicios del módulo
    │   └── types/               # Tipos del módulo
    └── documents/               # Módulo de documentos
```

## 🎯 Arquitectura

### Core Components

#### GlobalContext & Provider
El proyecto utiliza Context API para el manejo de estado global:

```typescript
// Contexto global para loading y notificaciones
const GlobalContext = createContext<GlobalContextType>(ContextValue)

// Provider que envuelve la aplicación
<GlobalProvider>
  <App />
</GlobalProvider>
```

#### Hooks Personalizados

**`useGlobalContext`**: Acceso al contexto global
```typescript
const { openLoadingBackdrop, setOpenLoadingBackdrop, setShowSnackbar } = useGlobalContext()
```

**`useRequest`**: Wrapper para peticiones HTTP
```typescript
const { GET, POST, PUT, DELETE } = useRequest()
```

### Módulos

Cada módulo sigue una estructura estándar:
- `components/`: Componentes específicos del módulo
- `hooks/`: Hooks personalizados del módulo
- `pages/`: Páginas del módulo
- `router/`: Configuración de rutas del módulo
- `services/`: Servicios y APIs del módulo
- `types/`: Tipos TypeScript del módulo
- `utils/`: Utilidades del módulo

### Routing

El routing utiliza lazy loading para optimizar la carga:

```typescript
const modules = useMemo(() => {
  return {
    Dashboard: lazy(() => import('modules/dashboard')),
    Chat: lazy(() => import('modules/chat')),
    // ... otros módulos
  }
}, [])
```

### Internacionalización

Soporte para múltiples idiomas con i18next:
- Detección automática del idioma del navegador
- Fallback a español
- Traducciones organizadas por módulo

## 🎨 Componentes Principales

### LoadingBackdrop
Backdrop de carga global controlado por el contexto.

### SnackBar
Sistema de notificaciones con diferentes tipos (info, success, error, warning).

### Sidebar
Navegación lateral con soporte para internacionalización.

### DashboardLayout
Layout principal que incluye sidebar y header.

## 📱 Uso

### Agregar un nuevo módulo

1. Crear la estructura en `src/modules/nuevo-modulo/`
2. Seguir la estructura estándar de carpetas
3. Agregar las rutas en `core/router/index.tsx`
4. Actualizar las traducciones si es necesario

### Usar el contexto global

```typescript
import { useGlobalContext } from 'core/hooks/useGlobalContext.hook'

const Component = () => {
  const { setOpenLoadingBackdrop, setShowSnackbar } = useGlobalContext()
  
  const handleAction = async () => {
    setOpenLoadingBackdrop(true)
    try {
      // Acción asíncrona
      setShowSnackbar({ type: 'success', message: 'Éxito!' })
    } catch (error) {
      setShowSnackbar({ type: 'error', message: 'Error!' })
    }
    setOpenLoadingBackdrop(false)
  }
}
```

### Realizar peticiones HTTP

```typescript
import { useRequest } from 'core/hooks/useRequest.hook'

const Component = () => {
  const { GET, POST } = useRequest()
  
  const fetchData = async () => {
    const data = await GET<ResponseType>('/api/endpoint')
    return data
  }
}
```

## 📋 Scripts Disponibles

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Construcción para producción
npm run lint     # Ejecutar ESLint
npm run preview  # Previsualizar build de producción
```

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE.md](LICENSE.md) para detalles.
