# Solidbit Core v2.0 - Soluciones de Software Empresarial

Este repositorio contiene la arquitectura base de **Solidbit**, un ecosistema diseñado para vender y distribuir **soluciones de software prefabricadas de grado empresarial**. Actúa como una plataforma integral que permite adquirir, personalizar e implementar infraestructura tecnológica sólida, ahorrando meses de desarrollo.

Nuestra propuesta se basa en proporcionar componentes base maduros que luego adaptamos a las necesidades específicas de tu modelo de negocio.

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/express.js-%23404d59.svg?style=for-the-badge&logo=express&logoColor=%2361DAFB)
![PostgreSQL](https://img.shields.io/badge/postgresql-%23316192.svg?style=for-the-badge&logo=postgresql&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-626CD9?style=for-the-badge&logo=Stripe&logoColor=white)

---

## 🚀 Resumen de la Plataforma

Solidbit no es solo un template visual, es una **aplicación Full-Stack** con un frontend interactivo en React, un backend en Express listo para procesar pagos y correos de forma segura, y una base de datos relacional robusta en PostgreSQL.

### 🌐 Interfaz Pública (Storefront)
*   **Catálogo de Soluciones:** Exploración de productos de software (módulos core, herramientas de desarrollo) con soporte para múltiples variantes, imágenes y metadatos.
*   **Búsqueda y Filtrado Inteligente:** Búsqueda en tiempo real, categorización profunda y paginación rápida para grandes catálogos.
*   **Carrito de Compras y Checkout Seguro:** Integración con Stripe Checkout Sessions para una experiencia de pago fluida y segura.
*   **Panel de Usuario (Mi Cuenta):** Historial de pedidos, gestión de información de contacto y seguimiento de implementaciones.

### ⚙️ Panel de Administración (Admin Dashboard)
*   **Gestión Centralizada:** Control total sobre el catálogo de soluciones de software, categorías y métricas de ventas.
*   **Procesamiento de Órdenes:** Flujo de trabajo completo para gestionar las solicitudes de los clientes y el despliegue de las soluciones adquiridas.
*   **Personalización y Configuración:** Herramientas para ajustar temas, colores y configuraciones globales de la plataforma.

## 💻 Stack Tecnológico

*   **Frontend:** React 18, Vite, Tailwind CSS 3, React Router DOM, React Query, Zustand.
*   **Backend:** Node.js, Express.js, TypeScript, JWT.
*   **Base de Datos:** PostgreSQL (mediante Supabase SDK).
*   **Pagos:** Stripe SDK & Webhooks.

## 🛠️ Instalación y Configuración

1.  Clonar el repositorio.
2.  Instalar dependencias: \`npm install\`
3.  Configurar variables de entorno en \`.env\`.
4.  Ejecutar en desarrollo: \`npm run dev\`
5.  Construir para producción: \`npm run build\` y \`npm start\`
