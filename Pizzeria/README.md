# Pizzeria

Proyecto desarrollado con React y Vite para el curso de Desafio Latam.

Este repositorio corresponde al hito final del proyecto, con consumo de API, autenticación de usuarios, perfil protegido y manejo global del carrito mediante Context API.

## Tecnologías

- React
- Vite
- Bootstrap
- React Bootstrap
- React Router
- JavaScript

## Funcionalidades implementadas

- Vista principal con listado dinámico de pizzas.
- Componente de tarjeta para mostrar nombre, ingredientes, imagen y precio.
- Formularios de login y registro con validaciones básicas.
- Vista de carrito con renderizado dinámico de productos.
- Botones para aumentar y disminuir la cantidad de cada ítem del carrito.
- Cálculo del total de la compra.
- Consumo de API para obtener el listado de pizzas.
- Vista de detalle de pizza consumiendo el endpoint de una pizza específica.
- Renderizado dinámico de ingredientes con `map`.
- Implementación de rutas con React Router.
- Navegación entre páginas desde el componente `NavBar`.
- Vista `Profile` para mostrar información del usuario autenticado.
- Vista `NotFound` para rutas no existentes.
- Uso de enlaces internos con `Link` para evitar recargas de página.
- Implementación de Context API con `CartContext` para manejar el estado del carrito de compras de forma global.
- Implementación de `useParams` para generar vistas dinámicas.
- Implementación de `UserContext` para login, registro, logout y obtención del perfil.
- Rutas protegidas para acceder a `Profile` solo con sesión iniciada.
- Navbar con enlaces condicionales según el estado de autenticación.

## Estructura principal

```text
src/
  components/
    CardPizza.jsx
    Footer.jsx
    Header.jsx
    NavBar.jsx
    coloresInstitucionales.css
    footerStyle.css
    header.css
    logstatus.css
  pages/
    Cart.jsx
    Home.jsx
    LoginPage.jsx
    NotFound.jsx
    Pizza.jsx
    profile.jsx
    Register.jsx
  context/
    CartContext.jsx
    UserContext.jsx
  utils/
    pizzas.js
    validoRegister.js
    valorCL.js
  App.jsx
  main.jsx
```

## Cómo ejecutar el proyecto

```bash
npm install
npm run dev
```

## Estado actual

La navegación principal del proyecto se encuentra configurada en `App.jsx` mediante `Routes` y `Route`. El proyecto ya integra `CartContext` y `UserContext` para manejar el carrito y la autenticación de forma global. Actualmente se cuenta con las siguientes rutas:

- `/` y `/home`: vista principal `Home`.
- `/register`: formulario de registro.
- `/login`: formulario de inicio de sesión.
- `/cart`: vista del carrito.
- `/pizza/p001`: vista de detalle de pizza.
- `/profile`: vista de perfil de usuario protegida con sesión activa.
- `*`: vista `NotFound` para páginas no existentes.

El componente `NavBar` utiliza enlaces internos para navegar hacia las rutas principales del proyecto y muestra opciones condicionales según el estado de autenticación: `Profile` y `Logout` cuando hay sesión iniciada, `Login` y `Register` cuando no la hay.

El flujo de autenticación consume `POST /api/auth/login`, `POST /api/auth/register` y `GET /api/auth/me`, guardando el token en `localStorage` y consultando el perfil del usuario desde el backend.

El backend local también consume el endpoint de pizzas:

- `GET /api/pizzas`

Para visualizar correctamente los datos consumidos desde la API, la API local se ejecutó en:

```text
http://127.0.0.1:5001/api/pizzas
```

## Autor
Micael Hidalgo Garay.
Proyecto académico realizado en Desafio Latam.
