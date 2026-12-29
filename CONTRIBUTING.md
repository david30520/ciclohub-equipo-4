# Guía de contribución

Gracias por contribuir al proyecto **CicloHub**.

Este documento describe cómo preparar el entorno de desarrollo, trabajar con el repositorio, utilizar los hooks, ejecutar las comprobaciones, crear Pull Requests y fusionar cambios en la rama principal.

---

## Índice

- [Guía de contribución](#guía-de-contribución)
    - [Índice](#índice)
    - [1. Requisitos previos](#1-requisitos-previos)
    - [2. Preparar el entorno de desarrollo](#2-preparar-el-entorno-de-desarrollo)
    - [3. Flujo de trabajo con Git](#3-flujo-de-trabajo-con-git)
        - [3.1. Elegir una tarea (Issues)](#31-elegir-una-tarea-issues)
        - [3.2. Actualizar la rama principal](#32-actualizar-la-rama-principal)
        - [3.3. Crear una rama de trabajo](#33-crear-una-rama-de-trabajo)
        - [3.4. Realizar cambios y commits](#34-realizar-cambios-y-commits)
        - [3.5. Subir los cambios](#35-subir-los-cambios)
        - [3.6. Crear un Pull Request](#36-crear-un-pull-request)
    - [4. Convenciones de código](#4-convenciones-de-código)
    - [5. Desarrollo de funcionalidades](#5-desarrollo-de-funcionalidades)
        - [5.1. Cómo añadir un endpoint](#51-cómo-añadir-un-endpoint)
    - [6. Pruebas y validaciones](#6-pruebas-y-validaciones)
    - [7. Revisión de Pull Requests](#7-revisión-de-pull-requests)
    - [8. Comunicación y colaboración](#8-comunicación-y-colaboración)
    - [9. Agradecimientos](#9-agradecimientos)

---

## 1. Requisitos previos

Antes de comenzar, asegúrate de disponer de las siguientes herramientas:

- Git para el control de versiones.

- Node.js 24, la versión indicada en [`.nvmrc`](.nvmrc), y npm para la gestión de dependencias.

## 2. Preparar el entorno de desarrollo

Clona el repositorio del equipo y entra en su directorio.

```bash
git clone https://github.com/david30520/ciclohub-equipo-4.git
cd ciclohub-equipo-4
```

Si utilizas nvm, ejecuta `nvm install` desde la raíz para seleccionar la versión de Node.js del proyecto.

Entra en `ciclohub/` e instala las dependencias de NestJS 11 y TypeScript. Ejecuta todos los comandos de npm y npx de esta guía desde ese directorio.

```bash
cd ciclohub
npm ci
```

Durante la instalación, el script `prepare` configura Git para usar los hooks de `.githooks/`. Puedes comprobarlo con `git config --get core.hooksPath`. Si no devuelve `.githooks`, ejecuta `npm run prepare`.

El monorepo contiene cinco aplicaciones en `apps/`. El siguiente comando inicia `api-gateway`, la aplicación predeterminada, en modo desarrollo en <http://localhost:3000>.

```bash
npm run start:dev
```

Las cinco aplicaciones usan el puerto 3000 por defecto. Para arrancar las demás a la vez que el gateway, asigna un puerto distinto a cada una con la variable `port` en minúsculas. Ejecuta cada línea en una terminal distinta desde `ciclohub/` (ejemplos para Bash).

```bash
port=3001 npm run start:dev -- usuarios
port=3002 npm run start:dev -- flota
port=3003 npm run start:dev -- alquileres
port=3004 npm run start:dev -- transportistas
```

## 3. Flujo de trabajo con Git

Se utilizará un flujo de trabajo basado en ramas y Pull Requests, **squash and merge**. No se deben realizar cambios directamente sobre la rama main.

### 3.1. Elegir una tarea (Issues)

Todo el trabajo parte de un Issue:

1. Busca en la pestaña **Issues** uno que no tenga a nadie asignado. Los marcados con `good first issue` son un buen punto de partida.
2. **Comenta en el Issue que vas a trabajar en él** y espera a que un miembro del grupo te lo asigne. Así nadie más empieza la misma tarea.
3. Si quieres proponer algo que no está, abre antes un Issue con la plantilla _Enhancement_ o _Bug_ y espera a que el equipo lo valide.

### 3.2. Actualizar la rama principal

Antes de comenzar una nueva tarea, actualiza tu repositorio local:

```bash
git switch main
git pull origin main
```

### 3.3. Crear una rama de trabajo

Cada nueva funcionalidad, corrección o modificación debe desarrollarse en una rama independiente.
Se recomienda utilizar como prefijo el mismo tipo que llevará el commit:

| Prefijo     | Uso                                                       |
| ----------- | --------------------------------------------------------- |
| `feat/`     | Nuevas funcionalidades                                    |
| `fix/`      | Corrección de errores                                     |
| `docs/`     | Cambios en la documentación                               |
| `test/`     | Incorporación o modificación de pruebas                   |
| `refactor/` | Mejoras internas del código sin cambiar su comportamiento |
| `chore/`    | Configuración y mantenimiento                             |
| `ci/`       | Cambios en el pipeline de integración continua            |

Ejemplos:

```bash
git switch -c feat/bicicletas-disponibles
git switch -c fix/validacion-alquiler
git switch -c docs/actualizacion-readme
```

### 3.4. Realizar cambios y commits

Los commits deben seguir la convención Conventional Commits, utilizando mensajes descriptivos que indiquen claramente el propósito del cambio.

La estructura será:

**tipo(ámbito): descripción breve del cambio**

Los tipos principales que se utilizarán en el proyecto son:
| Tipo | Uso |
|---|---|
| `feat` | Incorporación de nuevas funcionalidades. |
| `fix` | Corrección de errores. |
| `docs` | Cambios en la documentación. |
| `chore` | Tareas de mantenimiento y configuración del proyecto. |
| `test` | Incorporación o modificación de pruebas. |
| `refactor` | Mejoras internas del código sin modificar su comportamiento. |
| `ci` | Cambios en el pipeline de integración continua. |

El ámbito `(scope)` es opcional y permite identificar la parte del proyecto afectada (`api-gateway`, `usuarios`, `flota`, `alquileres`, `readme`…).

**Ejemplos de commits:**

```bash
git commit -m "feat(flota): añade la consulta de bicicletas disponibles"
git commit -m "fix(alquileres): devuelve 400 cuando falta el identificador de la bicicleta"
git commit -m "test(flota): comprueba la respuesta cuando no hay bicicletas disponibles"
git commit -m "docs(readme): documenta el arranque local"
git commit -m "chore: configura lint-staged para el pre-commit"
git commit -m "ci: añade comprobaciones de estilo, pruebas y compilación"
```

Se recomienda que los mensajes sean breves, claros y estén redactados en español de manera consistente, con el verbo en imperativo ("añade", "corrige").
Cada commit debe representar un cambio lógico y concreto. Se pueden realizar tantos commits como sean necesarios durante el desarrollo de una tarea.

### 3.5. Subir los cambios

Publica tu rama en GitHub:

```bash
git push -u origin nombre-de-tu-rama
```

### 3.6. Crear un Pull Request

Cuando termines tu trabajo, abre un Pull Request hacia la rama main usando la plantilla.
Antes de solicitar la integración, comprueba que:

- Los cambios corresponden al objetivo de la tarea.

- El código cumple las convenciones de estilo y los tests pasan en local (ver [6. Pruebas y validaciones](#6-pruebas-y-validaciones)).

- No se han introducido archivos innecesarios.

- La descripción del Pull Request explica claramente los cambios realizados.

- Si resuelve un Issue, la descripción incluye `Closes #N`, donde `N` es el número del Issue. Así GitHub lo cerrará automáticamente al fusionar.

- **El título del Pull Request sigue la convención de commits** (`tipo(ámbito): descripción`). Al hacer _Squash and merge_, el título se convierte en el mensaje del commit en main. Si el PR tiene varios commits, GitHub propone como título el nombre de la rama: cámbialo antes de fusionar.

Los Pull Requests deberán superar las comprobaciones automáticas que estén configuradas y obtener la revisión y aprobación correspondiente de los propietarios del código.

Si main avanza mientras tu Pull Request está abierto, actualiza tu rama antes de fusionar. Puedes usar **Update branch** en el Pull Request si está disponible.

La integración se realizará mediante Squash and merge, de manera que todos los commits del Pull Request se combinen en un único commit en main.

## 4. Convenciones de código

El proyecto utiliza ESLint y Prettier para TypeScript. La configuración de [Prettier](ciclohub/.prettierrc) establece dos espacios de sangría, comillas dobles y punto y coma. [ESLint](ciclohub/eslint.config.mjs) también comprueba el formato mediante `eslint-plugin-prettier`.

Desde `ciclohub/` puedes comprobar el código sin modificar los archivos.

```bash
npm run format:check
npm run lint:check
```

Para aplicar las correcciones automáticas de ESLint y Prettier en todas las aplicaciones, ejecuta `npm run lint`.

Antes de cada commit, el [hook de pre-commit](.githooks/pre-commit) ejecuta `lint-staged` sobre los archivos preparados con `git add` en `ciclohub/`. Aplica `eslint --fix` a los archivos TypeScript y `prettier --write` a los archivos JSON, Markdown y YAML. Si queda algún error, el commit se detiene.

## 5. Desarrollo de funcionalidades

Al implementar nuevas funcionalidades:

- Mantén una estructura de código clara y organizada.

- Utiliza nombres descriptivos para clases, métodos y variables.

- Evita duplicar código cuando pueda reutilizarse una implementación existente.

- Gestiona adecuadamente los errores y las entradas no válidas.

- Mantén la compatibilidad con Node.js 24, NestJS 11 y la configuración de [TypeScript](ciclohub/tsconfig.json) del proyecto.

- Respeta el contrato de la API acordado con el resto de los grupos del proyecto.

### 5.1. Cómo añadir un endpoint

Este ejemplo muestra cómo añadir una consulta de bicicletas disponibles en `flota`.

1. **Define el contrato** de la ruta, los parámetros, la respuesta y los posibles errores.
2. **Implementa la lógica de negocio** en un servicio de `apps/flota/src/`, como `flota.service.ts`.
3. **Añade la ruta** en `flota.controller.ts` y delega la consulta en el servicio. Si creas un controlador o un servicio nuevo, regístralo en `flota.module.ts`.
4. **Añade pruebas unitarias** en archivos `*.spec.ts` junto al código y comprueba la respuesta HTTP en `apps/flota/test/app.e2e-spec.ts`. Cubre también el caso en que no haya bicicletas disponibles.
5. **Actualiza la documentación** de la API si cambia el contrato.
6. Ejecuta las [pruebas y validaciones](#6-pruebas-y-validaciones) y abre el Pull Request enlazando el Issue con `Closes #N`.

## 6. Pruebas y validaciones

El [workflow de CI](.github/workflows/ci.yml) se ejecuta en los Pull Requests hacia `main`, en los pushes a `main` y de forma manual desde GitHub Actions. El job `checks` comprueba el formato, ESLint, los tipos y la compilación. Solo cuando pasa se inicia el job `tests`, que ejecuta Jest y, si las pruebas pasan, SonarQube.

Para reproducir las comprobaciones de Node.js desde `ciclohub/`, ejecuta los siguientes comandos después de `npm ci`.

```bash
npm run format:check  # Prettier sin modificar archivos
npm run lint:check    # ESLint sin correcciones y sin admitir avisos
npm run typecheck     # Tipos de las aplicaciones, bibliotecas y pruebas
npm run build:all     # Compilación de todos los proyectos de NestJS
npm run test:ci       # Pruebas unitarias y E2E con cobertura conjunta
```

Jest busca pruebas unitarias (`*.spec.ts` y `*.test.ts`) y E2E (`*.e2e-spec.ts`) en `apps/` y `libs/`. El código de `libs/domain/` lo proporcionan los profesores y queda fuera de la búsqueda de pruebas, de la cobertura y de SonarQube. Prettier, ESLint y TypeScript siguen comprobándolo. Las demás bibliotecas se incluyen automáticamente.

Durante el desarrollo puedes elegir qué pruebas ejecutar y filtrar por aplicación.

```bash
npm test                       # Todas las pruebas unitarias
npm run test:watch             # Unitarias al cambiar archivos
npm run test:cov               # Unitarias con cobertura
npm run test:e2e               # E2E de todas las aplicaciones
npm run test:e2e -- apps/flota # Solo las E2E de flota
```

Las nuevas funcionalidades deben incluir pruebas que permitan verificar su comportamiento y detectar posibles regresiones.

**Informes de CI**

En el resumen de GitHub Actions, `dorny/test-reporter` lee `reports/junit.xml` y muestra los resultados por suite y por prueba. La tabla de cobertura se genera a partir de `coverage/coverage-summary.json`. El artefacto `informes-ci` conserva los informes disponibles durante 14 días, incluso si fallan las pruebas o el análisis.

Después de ejecutar `npm run test:ci` en local, abre `coverage/index.html` para consultar la cobertura por archivo. Jest también genera LCOV, Cobertura XML y el resumen JSON en `coverage/`, además de `reports/junit.xml` y `reports/jest.json`.

**Quality Gate.** Tras pasar las pruebas, el runner inicia SonarQube Community Build y PostgreSQL en Docker con credenciales temporales. No hace falta configurar secretos en GitHub. Se analiza primero la base del Pull Request, el estado anterior al push o el commit padre en una ejecución manual. Después se analiza el código actual con la cobertura LCOV. Así el Quality Gate predeterminado `Sonar way` evalúa el código nuevo aunque la instancia se cree desde cero.

Si el Quality Gate falla, la CI falla. Consulta `reports/quality-gate.json` y `reports/sonar-issues.json` en el artefacto para ver las condiciones y las incidencias del código nuevo. Al terminar se eliminan los contenedores y sus datos.

## 7. Revisión de Pull Requests

Todos los cambios deben integrarse mediante Pull Requests.

Durante la revisión:

- Los colaboradores pueden comentar y proponer mejoras.

- El autor debe atender las observaciones recibidas.

- Los propietarios del código revisarán los cambios correspondientes.

- No se debe integrar un Pull Request que tenga comprobaciones obligatorias fallidas o revisiones pendientes.

- Antes de pulsar _Squash and merge_, revisa que el título del commit siga la convención.

Una vez aprobado y validado, se utilizará **Squash and merge** para integrarlo en main.

## 8. Comunicación y colaboración

Si tienes dudas sobre una implementación, encuentras un error o quieres proponer una mejora:

- Consulta primero los Issues existentes.

- Si no existe uno relacionado, abre un nuevo Issue describiendo el problema o la propuesta.

- Antes de empezar una tarea, comenta en su Issue para que te la asignen (ver [3.1](#31-elegir-una-tarea-issues)).

- Evita duplicar tareas o implementar cambios que puedan entrar en conflicto con el trabajo de otros colaboradores.

- Coordina con el equipo cualquier modificación que afecte al contrato de la API compartida.

## 9. Agradecimientos

Gracias a todos los colaboradores que participan en el desarrollo de CicloHub.
La colaboración, la revisión del código y el cumplimiento de estas pautas ayudan a mantener un proyecto organizado, mantenible y de calidad.
