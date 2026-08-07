# Arquitectura del proyecto

Este proyecto sigue una arquitectura por capas para separar claramente la interfaz, la lógica de negocio y el acceso a datos. Está construido con React, TypeScript y Vite, y su objetivo es mostrar un catálogo de guitarras y gestionar un carrito de compras persistido en el navegador.

## 1. Objetivo general

La aplicación tiene tres responsabilidades principales:

- Mostrar el catálogo de guitarras desde una fuente local.
- Permitir agregar, quitar y modificar la cantidad de productos en el carrito.
- Persistir el estado del carrito mediante localStorage para conservarlo entre recargas

## 2. Estructura de carpetas

```text
src/
├── components/      Componentes visuales y de UI.
├── data/            Fuente de datos local inicial.
├── dtos/            Tipos que representan datos externos o de persistencia.
├── hooks/           Lógica reutilizable y estado compartido.
├── mappers/         Conversión entre DTOs y modelos de dominio.
├── models/          Tipos del dominio de la aplicación.
├── services/        Acceso a datos y almacenamiento persistente.
├── App.tsx          Componente principal que compone la vista.
└── main.tsx         Punto de entrada de la aplicación.
```

## 3. Responsabilidades por capa

### Components

Contiene los componentes visuales que renderizan la interfaz:

- Header: muestra el logo y el contenido del carrito.
- Guitar: renderiza cada producto del catálogo y dispara la acción de agregar al carrito.

Estos componentes reciben props y no contienen lógica de negocio compleja.

### Hooks

El hook useCart centraliza la lógica del carrito:

- Inicializa el catálogo con getGuitars().
- Inicializa el carrito con getStoredCart().
- Expone funciones para agregar, eliminar, incrementar, decrementar y vaciar el carrito.
- Calcula estados derivados como isEmpty y cartTotal.

Esto evita que la lógica del carrito quede mezclada dentro de los componentes.

### Services

Los servicios son el punto de acceso a datos y almacenamiento:

- guitar.service.ts: obtiene el catálogo y encapsula la fuente de datos.
- cart-storage.service.ts: gestiona la persistencia del carrito en localStorage.

Gracias a esta capa, si en el futuro se reemplaza la base local por una API, solo se modificaría el servicio sin afectar completamente la UI.

### Mappers

La carpeta mappers convierte los datos crudos a modelos usados por la aplicación:

- mapGuitarDtoToModel(): transforma la estructura de GuitarDto a Guitar.

Esto permite que la UI trabaje con un modelo limpio y estable.

### Models y DTOs

- models/: define los tipos usados por la aplicación, como Guitar y CartItem.
- dtos/: define la estructura esperada de los datos de entrada, como GuitarDto.

Esta separación ayuda a mantener el código tipado y preparado para cambios en el formato de los datos.

## 4. Flujo de datos

El flujo principal del proyecto es el siguiente:

```text
data/db.ts -> services/guitar.service.ts -> mappers -> models -> hooks/useCart.ts -> components
```

### Flujo del catálogo

1. El archivo data/db.ts contiene los datos iniciales del catálogo.
2. guitar.service.ts obtiene esos datos y los transforma mediante el mapper.
3. useCart inicializa el estado del catálogo y lo expone a App.
4. App renderiza los productos con el componente Guitar.

### Flujo del carrito

1. El usuario hace click en “Agregar al carrito”.
2. useCart recibe la guitarra y actualiza el estado del carrito.
3. El efecto del hook guarda el carrito en localStorage.
4. Header refleja los cambios y muestra el resumen del carrito.

## 5. Patrón de arquitectura utilizado

El proyecto usa un enfoque de arquitectura por capas con estas características:

- Separación de responsabilidades.
- Bajo acoplamiento entre UI y acceso a datos.
- Lógica centralizada en hooks.
- Facilidad para reemplazar la fuente de datos sin reescribir toda la aplicación.

## 6. Punto de entrada de la app

- main.tsx: monta la aplicación en el DOM.
- App.tsx: es el componente raíz que compone la vista principal.

## 7. Decisiones de diseño actuales

- No se usa Context API ni Redux; el estado del carrito se gestiona con un custom hook.
- Los datos del catálogo son locales, pero la arquitectura está preparada para migrar a una API.
- El manejo de persistencia está aislado en un servicio para evitar mezclar almacenamiento con UI.

## 8. Extensibilidad

La arquitectura permite evolucionar el proyecto de forma limpia:

- Cambiar la fuente de datos de local a una API REST o GraphQL.
- Añadir más vistas como detalle de producto, checkout o historial de compras.
- Reutilizar la lógica del carrito en otras interfaces.
- Mejorar la tipificación si se amplía el modelo de dominio.

En resumen, la arquitectura actual es simple, clara y suficientemente modular para crecer sin perder organización.

## 2. Estructura completa (vista tipo árbol)

La siguiente vista organiza los directorios y archivos principales en un formato tipo árbol con notas a la derecha — similar al estilo visual de la imagen que proporcionaste. Lista tanto los ficheros reales del repositorio como puntos de extensión recomendados.

```text
guitarla-ts/                               # Raíz del proyecto
├── package.json                            # Metadatos y scripts (dev/build/preview)
├── next-env.d.ts                           # Tipos para Next (generado por Next)
├── next.config.js?                         # Opcional: configuración de Next
├── tsconfig.json / tsconfig.app.json       # Configuración de TypeScript
├── public/                                 # Archivos públicos (estáticos)
│   └── img/                                # Imágenes usadas por la UI (logo, productos, íconos)
├── app/                                    # Enrutamiento y layouts de Next (App Router)
│   ├── layout.tsx                          # Root layout (carga global CSS)
│   ├── page.tsx                            # Página principal (lista de productos)
│   └── globals.css                         # Estilos globales del App Router
├── src/                                    # Código fuente compartido (componentes, hooks, servicios)
│   ├── App.tsx                             # (Opcional) componente raíz usado durante migración
│   ├── index.css / App.css                 # Estilos existentes
│   ├── components/                         # Componentes visuales y de UI
│   │   ├── Header.tsx                      # Header con vista y control del carrito
│   │   └── Guitar.tsx                      # Componente que renderiza cada guitarra
│   ├── data/                               # Seed de datos local (catálogo)
│   │   └── db.ts                           # Array de `GuitarDto` (datos iniciales)
│   ├── dtos/                               # DTOs (forma de datos externos/persistencia)
│   │   └── guitar.dto.ts                   # Definición de GuitarDto
│   ├── models/                             # Tipos / modelos del dominio
│   │   ├── guitar.model.ts                 # `Guitar`
│   │   └── cart-item.model.ts              # `CartItem` = `Guitar` + `quantity`
│   ├── hooks/                              # Hooks reutilizables y estado
│   │   └── useCart.ts                      # Lógica del carrito (estado, reglas, persistencia)
│   ├── mappers/                            # Mappers entre DTOs y modelos
│   │   └── guitar.mapper.ts                # mapGuitarDtoToModel()
│   └── services/                           # Acceso a datos y persistencia
│       ├── guitar.service.ts               # Punto único para obtener catálogo
│       └── cart-storage.service.ts         # getStoredCart() / saveCart() (localStorage)
├── README.md                               # Documentación general del repo
└── ARCHITECTURE.md                         # Documento de arquitectura (este archivo)
```

### Comentarios a la derecha del árbol (resumen rápido)

- `public/img/` : imágenes de producto y assets estáticos.
- `src/data/db.ts` : seed local usado por `guitar.service.ts`.
- `hooks/useCart.ts` : centraliza las reglas del carrito y la persistencia (usa `cart-storage.service`).
- `mappers/` : adapta cualquier cambio en el formato externo antes de exponerlo a la UI.

## 3. Plantilla de rutas y grupos (estilo carpeta/routing)

Si en el futuro se migra a un framework que use routing por carpetas (por ejemplo Next.js), una organización sugerida adaptada a este proyecto podría verse así:

```text
(public)/                # Ruta pública / tienda
|  page.tsx              # Catálogo (listado)
|  cart/                 # Detalle de compra
|    page.tsx
/
(admin)/                 # Panel administrativo (privado)
|  dashboard/            # Dashboard principal
|    page.tsx
|  guitars/              # CRUD de Guitarras (list, create, edit)
|    page.tsx
|    create/page.tsx
|    [id]/edit/page.tsx
```

Esta sección es orientativa y no modifica la estructura actual, pero ayuda a planear migraciones o expansiones.

## 4. Checklist de consistencia

- [x] `src/components` renderiza la UI y no contiene lógica de persistencia.
- [x] `useCart` contiene la lógica del carrito y expone una API clara para los componentes.
- [x] `services` encapsulan la fuente de datos y el almacenamiento.
- [x] `mappers` transforman DTOs a modelos de dominio.

## 5. Siguientes pasos recomendados

- Añadir un diagrama (PNG/SVG) en `public/` si se necesita una representación visual para la documentación.
- Crear `src/README.md` con convenciones de mappers/DTOs si el equipo va a crecer.
- Si se migra a una API real, añadir `src/services/api.client.ts` y documentar el contrato de DTOs.

