# Calendar App

Aplicación de calendario hecha con **React**. Puedes registrarte, iniciar sesión y crear, editar y borrar eventos. Los eventos se guardan en un backend REST, y la sesión usa un token JWT.

El proyecto incluye **81 pruebas automatizadas** hechas con Jest y React Testing Library.

## Funcionalidades

- **Autenticación:** registro, inicio de sesión y cierre de sesión. La sesión se renueva sola con el token guardado.
- **Rutas protegidas:** sin sesión solo se puede ver el login. Con sesión, se redirige al calendario.
- **Calendario** con vistas de mes, semana, día y agenda, en español. La app recuerda la última vista que usaste.
- **Eventos:** crear, editar y borrar. Se validan las fechas y el título.
- **Colores por dueño:** tus eventos se ven en azul y los de otros usuarios en gris.

## Tecnologías

| Área                | Herramientas                                   |
| ------------------- | ---------------------------------------------- |
| UI                  | React 18, Bootstrap 5, React Bootstrap Icons   |
| Estado              | Redux Toolkit, React Redux                     |
| Rutas               | React Router 6                                 |
| Calendario y fechas | React Big Calendar, React Datepicker, date-fns |
| HTTP                | Axios (con un interceptor que agrega el token) |
| Alertas y modales   | SweetAlert2, React Modal                       |
| Build               | Vite                                           |
| Pruebas             | Jest 30, React Testing Library, jsdom, Babel   |

## Cómo correrlo

### Requisitos

- Node.js 20.19 o superior (lo pide Vite 8)
- Yarn (o npm)
- El **backend** de la app corriendo. Por defecto el frontend lo busca en `http://localhost:4000/api`.

### Pasos

1. Clona el repositorio:

   ```bash
   git clone https://github.com/IvanJason32/Calendar-Frontend-React.git
   cd Calendar-Frontend-React
   ```

2. Instala las dependencias:

   ```bash
   yarn install
   ```

3. Crea un archivo `.env` en la raíz con estas variables:

   ```env
   VITE_MODE=dev
   VITE_API_URL=http://localhost:4000/api
   ```

4. Levanta el servidor de desarrollo:
   ```bash
   yarn dev
   ```

### Variables de entorno

| Variable       | Para qué sirve                                                                                |
| -------------- | --------------------------------------------------------------------------------------------- |
| `VITE_API_URL` | URL base del backend.                                                                         |
| `VITE_MODE`    | Modo de la app. Con `test`, el modal no busca el elemento `#root` (no existe en las pruebas). |

Las pruebas leen sus variables de `.env.test`, que necesita las mismas dos variables, con `VITE_MODE=test`.

## Scripts

| Comando        | Qué hace                                        |
| -------------- | ----------------------------------------------- |
| `yarn dev`     | Servidor de desarrollo con recarga en caliente. |
| `yarn build`   | Genera la versión de producción en `dist/`.     |
| `yarn preview` | Sirve localmente la versión de producción.      |
| `yarn lint`    | Revisa el código con ESLint.                    |
| `yarn test`    | Corre las pruebas en modo _watch_.              |

Para correr las pruebas una sola vez y ver la cobertura:

```bash
npx jest --coverage
```

## Pruebas

Hay **81 pruebas en 18 archivos**, todas pasando. Están en `tests/`, que sigue la misma estructura que `src/`:

| Área                                                                    | Qué se prueba                                                                                                                        |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| **API**                                                                 | La URL base y que el interceptor agregue el `x-token`, sin hacer peticiones reales.                                                  |
| **Slices** (`auth`, `calendar`, `ui`)                                   | El estado inicial y cada reducer.                                                                                                    |
| **Hooks** (`useAuthStore`, `useCalendarStore`, `useUiStore`, `useForm`) | Login, registro, renovación del token, CRUD de eventos, manejo de errores y validaciones del formulario.                             |
| **Helpers**                                                             | La conversión de fechas y los textos del calendario en español.                                                                      |
| **Componentes**                                                         | El modal de eventos (validaciones, precarga, envío, cerrar con Escape), los botones flotantes, el Navbar y el render de cada evento. |
| **Páginas**                                                             | El login y el registro, y la página del calendario (carga de eventos y guardar la vista).                                            |
| **Router**                                                              | La pantalla de carga y las redirecciones según haya sesión o no.                                                                     |

Algunas decisiones de las pruebas:

- **Se prueba lo que ve y hace el usuario**, no la implementación. Los elementos se buscan por su rol y su nombre accesible (`getByRole`).
- **Cero peticiones reales:** Axios se mockea con `jest.spyOn`, y los hooks con `jest.mock`.
- **Las fechas no cambian entre corridas,** gracias a los _fake timers_ de Jest.
- **Los datos de prueba se reutilizan** desde `tests/fixtures/`.

## Estructura

```
src/
├── api/          # Instancia de Axios e interceptor del token
├── auth/         # Página de login y registro
├── calendar/     # Página del calendario y sus componentes
├── helpers/      # Localizador, textos en español, conversión de fechas, variables de entorno
├── hooks/        # Custom hooks que conectan los componentes con Redux y la API
├── router/       # Rutas públicas y privadas
└── store/        # Store de Redux y slices (auth, calendar, ui)

tests/            # Misma estructura que src/, más fixtures/ y mocks/
```

## Créditos

Proyecto hecho como parte del curso de React de [DevTalles](https://devtalles.com/).
