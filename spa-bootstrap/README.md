# SPA Angular + Bootstrap

Proyecto base para la consigna del módulo: componentes, Bootstrap, TypeScript, listado con `*ngFor`, `@HostBinding` y formulario con variables de plantilla `#`.

## Requisitos cubiertos
- Bootstrap instalado por **npm** y cargado en estilos globales mediante `angular.json`.
- Componentes que usan clases de Bootstrap.
- Interpolación `{{ }}` en `HeaderComponent`.
- Listado con `UL/LI` y `*ngFor` en `ItemsListComponent`.
- `@HostBinding` aplicado en `ItemsListComponent`.
- Formulario con variables de plantilla `#` y `ngSubmit` que invoca una función TS para **agregar** ítems.
- Actualización **reactiva** del array (la UI se refresca automáticamente).

## Cómo ejecutar
```bash
npm install
npm start
# se abrirá en http://localhost:4200
```

## Estructura
```
src/
 └─ app/
    ├─ app.module.ts
    ├─ app-routing.module.ts
    ├─ app.component.{ts,html}
    ├─ components/
    │   ├─ header/
    │   │   ├─ header.component.{ts,html}
    │   └─ items-list/
    │       ├─ items-list.component.{ts,html}
    └─ pages/
        └─ home/
            ├─ home.component.{ts,html}
```

## Notas
- Este proyecto está pensado para Angular **17**. Si usas otra versión de Angular CLI, puedes actualizar dependencias con `ng update`.
- Si prefieres importar Bootstrap desde `styles.css`, reemplaza la entrada en `angular.json` por: `@import 'bootstrap/dist/css/bootstrap.min.css';`.
