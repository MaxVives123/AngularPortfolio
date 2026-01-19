# 🚀 Instrucciones de Instalación y Ejecución

## Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** (versión 18 o superior): [https://nodejs.org/](https://nodejs.org/)
- **npm** (viene con Node.js)

## Instalación

1. **Instalar dependencias de Node.js:**

```bash
npm install
```

## Ejecución

Para ejecutar la aplicación en modo desarrollo:

```bash
npm start
```

La aplicación se abrirá automáticamente en tu navegador en `http://localhost:4200/`

## Compilación para Producción

Para crear una versión optimizada para producción:

```bash
npm run build
```

Los archivos compilados estarán en el directorio `dist/`

## Estructura del Proyecto

```
angular-portfolio/
├── src/
│   ├── app/
│   │   ├── core/                    # Componentes y servicios core
│   │   │   ├── components/          # Header, Footer
│   │   │   ├── guards/              # AuthGuard
│   │   │   ├── interceptors/        # HTTP Interceptors
│   │   │   └── services/            # LoadingService
│   │   ├── features/                # Módulos de características (lazy loaded)
│   │   │   ├── portfolio/           # Portfolio personal
│   │   │   ├── components-demo/     # Demo de comunicación
│   │   │   ├── directives-demo/     # Demo de directivas
│   │   │   ├── pipes-demo/          # Demo de pipes
│   │   │   ├── services-demo/       # Demo de servicios
│   │   │   ├── routing-demo/        # Demo de routing
│   │   │   ├── forms-demo/          # Demo de formularios
│   │   │   ├── state-demo/          # Demo de gestión de estado
│   │   │   └── http-demo/           # Demo de HTTP
│   │   ├── pages/                   # Páginas principales
│   │   ├── shared/                  # Directivas y pipes compartidos
│   │   ├── app.component.*          # Componente raíz
│   │   ├── app.module.ts            # Módulo principal
│   │   └── app-routing.module.ts    # Configuración de rutas
│   ├── assets/                      # Recursos estáticos
│   ├── styles.scss                  # Estilos globales
│   └── index.html                   # HTML principal
├── package.json                     # Dependencias del proyecto
├── angular.json                     # Configuración de Angular CLI
├── tsconfig.json                    # Configuración de TypeScript
└── README.md                        # Documentación del proyecto
```

## Navegación de la Aplicación

### Secciones Principales:

1. **Home** (`/`) - Página de inicio con introducción
2. **Portfolio** (`/portfolio`) - Tu información profesional
   - Perfil
   - Experiencia
   - Habilidades
   - Proyectos

3. **Componentes** (`/components`) - Ejemplos de:
   - @Input / @Output
   - ViewChild
   - Comunicación padre-hijo

4. **Directivas** (`/directives`) - Ejemplos de:
   - *ngIf, *ngFor, *ngSwitch
   - Directivas personalizadas (highlight, tooltip)

5. **Pipes** (`/pipes`) - Ejemplos de:
   - Pipes built-in (date, currency, etc.)
   - Pipes personalizados (capitalize, truncate, filter)

6. **Servicios** (`/services`) - Ejemplos de:
   - Inyección de dependencias
   - providedIn: 'root'
   - Servicios singleton

7. **Routing** (`/routing`) - Ejemplos de:
   - Lazy loading
   - Route guards
   - Navegación programática

8. **Formularios** (`/forms`) - Ejemplos de:
   - Template-driven forms
   - Reactive forms
   - Validaciones

9. **Estado** (`/state`) - Ejemplos de:
   - BehaviorSubject
   - Observable patterns
   - Estado compartido

10. **HTTP** (`/http`) - Ejemplos de:
    - HttpClient
    - HTTP Interceptors
    - Manejo de errores

## Funcionalidades Implementadas

✅ **Arquitectura Modular** - Separación clara de concerns
✅ **Lazy Loading** - Carga diferida de módulos
✅ **Route Guards** - Protección de rutas
✅ **HTTP Interceptors** - AuthInterceptor, LoadingInterceptor
✅ **Directivas Personalizadas** - highlight, tooltip
✅ **Pipes Personalizados** - capitalize, truncate, filter, exponential
✅ **Formularios** - Template-driven y Reactive con validaciones
✅ **Gestión de Estado** - Con BehaviorSubject y Observables
✅ **Diseño Responsive** - Adaptable a móviles y tablets
✅ **Estilos Modernos** - SCSS con variables CSS
✅ **Buenas Prácticas** - TypeScript strict mode, código limpio

## Personalización

### Actualizar tu información personal:

Edita el archivo `src/app/features/portfolio/components/profile/profile.component.ts`:

```typescript
profile = {
  name: 'Tu Nombre',
  title: 'Tu Título Profesional',
  location: 'Tu Ubicación',
  email: 'tu@email.com',
  linkedin: 'tu-url-linkedin',
  summary: 'Tu descripción profesional'
};
```

### Modificar experiencia:

Edita `src/app/features/portfolio/components/experience/experience.component.ts`

### Actualizar habilidades:

Edita `src/app/features/portfolio/components/skills/skills.component.ts`

### Añadir proyectos:

Edita `src/app/features/portfolio/components/projects/projects.component.ts`

## Solución de Problemas

### Error: "Cannot find module @angular/..."
```bash
npm install
```

### Puerto 4200 ocupado
```bash
ng serve --port 4300
```

### Limpiar caché de Angular
```bash
npm run ng cache clean
```

## Comandos Útiles

```bash
# Generar nuevo componente
ng generate component nombre-componente

# Generar nuevo servicio
ng generate service nombre-servicio

# Generar nuevo módulo
ng generate module nombre-modulo

# Ejecutar tests
ng test

# Ver versión de Angular CLI
ng version
```

## Recursos Adicionales

- [Documentación de Angular](https://angular.io/docs)
- [Angular CLI](https://angular.io/cli)
- [RxJS](https://rxjs.dev/)
- [TypeScript](https://www.typescriptlang.org/)

## Soporte

Si encuentras algún problema o tienes preguntas, revisa:
- La documentación oficial de Angular
- Los ejemplos de código en cada sección de la aplicación
- Los comentarios en el código fuente

---

**¡Buena suerte en tus entrevistas técnicas! 🎯**
