# BS-A2 · Formulario de inscripción a un curso

Aplicación web para gestionar inscripciones a cursos de formación, desarrollada con **Angular** (Standalone Components y Reactive Forms) y **Bootstrap 5**. Incluye validación completa del formulario (DNI español con letra correcta y edad mínima de 16 años), mensajes de error condicionales, modal con resumen de datos, alerta de éxito y tabla de inscripciones con opción de eliminar.

**Autor/a:** Mari Paz Sanz Nadal
**Asignatura:** Diseño de interfaces
**Curso:** DAW
**Código del ejercicio:** BS-A2

---

## Tecnologías utilizadas

- [Angular](https://angular.dev/) (Standalone Components, Reactive Forms, Signals).
- [Bootstrap 5](https://getbootstrap.com/) configurado en `angular.json` (`styles` y `scripts`).
- TypeScript y HTML.
- Directivas de control de flujo de Angular (`@if`, `@for`).
- Validadores personalizados síncronos (`ValidatorFn`).

---

## Requisitos previos

- **Node.js** en versión LTS (≥ 18) y **npm** instalados.
- **Angular CLI** instalado de forma global (`npm install -g @angular/cli`).
- Editor recomendado: Visual Studio Code.
- Git configurado y cuenta en GitHub o GitLab.

---

## Instalación y ejecución

1. Clona el repositorio:

   ```bash
   git clone https://github.com/[tu-usuario]/bs-a2-[apellido].git
   cd bs-a2-[apellido]
   ```

1. Instala las dependencias:

```
bash
npm install
```

3. Arranca el servidor de desarrollo:

**bash**

```
ng serve -o
```

4. Genera la build de producción:

**bash**

```
ng build
```

bs-a2-[apellido]/
├── src/
│ ├── app/
│ │ ├── components/
│ │ │ ├── formulario-inscripcion/
│ │ │ │ ├── formulario-inscripcion.ts
│ │ │ │ └── formulario-inscripcion.html
│ │ │ └── tabla-inscripciones/
│ │ │ ├── tabla-inscripciones.ts
│ │ │ └── tabla-inscripciones.html
│ │ ├── services/
│ │ │ └── inscripciones.ts # Servicio con signal de inscripciones
│ │ ├── validators/
│ │ │ └── custom-validators.ts # dniValidator y edadMinimaValidator
│ │ ├── app.ts # Componente raíz
│ │ └── app.html # Composición principal
│ ├── styles.css
│ └── index.html
├── angular.json # Configuración de Bootstrap
├── package.json
└── README.md
