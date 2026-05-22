# Pizzeria

Proyecto desarrollado con React y Vite para el curso de Desafio Latam.

En este punto del proyecto se completó el hito 7, enfocado en el uso de useParams y userContext.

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
- Nueva vista de detalle de pizza consumiendo el endpoint de una pizza específica.
- Renderizado dinámico de ingredientes con `map`.
- Implementación de rutas con React Router.
- Navegación entre páginas desde el componente `NavBar`.
- Nueva vista `Profile` para mostrar información del usuario.
- Vista `NotFound` para rutas no existentes.
- Uso de enlaces internos con `Link` para evitar recargas de página.
 - Implementación de Context API con `CartContext` para manejar el estado del carrito de compras (agregar, quitar, actualizar cantidades) de forma global.
- Implementación de useParams para generar layouts dinámicas.
- Implemntación de userContext para manejar la autentificación de usuario y sus respectivos permisos.

## Estructura principal

```text
src/
  components/
    CardPizza.jsx
    Footer.jsx
    Header.jsx
    NavBar.jsx
  pages/
    Cart.jsx
    Home.jsx
    Login.jsx
    NotFound.jsx
    Pizza.jsx
    profile.jsx
    Register.jsx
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

La navegación principal del proyecto se encuentra configurada en `App.jsx` mediante `Routes` y `Route`. Se agregó `CartContext` usando Context API para centralizar el estado del carrito y facilitar su acceso desde cualquier componente. Actualmente se cuenta con las siguientes rutas:

- `/` y `/home`: vista principal `Home`.
- `/register`: formulario de registro.
- `/login`: formulario de inicio de sesión.
- `/cart`: vista del carrito.
- `/pizza/p001`: vista de detalle de pizza.
- `/profile`: vista de perfil de usuario.
- `*`: vista `NotFound` para páginas no existentes.

El componente `NavBar` utiliza enlaces internos para navegar hacia las rutas principales del proyecto. Además, muestra enlaces condicionales según el valor de `token`, permitiendo alternar entre opciones de usuario autenticado (`Profile`, `Logout`) y usuario no autenticado (`Login`, `Register`).

Para visualizar correctamente los datos consumidos desde la API, la API local se ejecutó en:

```text
http://127.0.0.1:5001/api/pizzas
```

## Autor
Micael Hidalgo Garay.
Proyecto académico realizado en Desafio Latam.
