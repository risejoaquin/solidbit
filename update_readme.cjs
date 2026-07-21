const fs = require('fs');

let content = fs.readFileSync('README.md', 'utf-8');
content = content.replace(
  /# Solidbit E-commerce - Arquitectura Full-Stack\n\nEste repositorio contiene una plataforma de comercio electrónico \*\*B2C \/ D2C\*\* completa, escalable y robusta, construida desde cero. No es una simple plantilla; es una aplicación de extremo a extremo que incluye la tienda principal interactiva, un panel de administración avanzado para la gestión del negocio, un servidor API nativo propio, autenticación, notificaciones por correo y un motor de pagos real./,
  '# Solidbit Core v2.0 - Soluciones de Software Empresarial\n\nEste repositorio contiene la arquitectura base de Solidbit, un ecosistema diseñado para vender y distribuir **soluciones de software prefabricadas de grado empresarial**. Actúa como una plataforma integral que permite adquirir, personalizar e implementar infraestructura tecnológica sólida, ahorrando meses de desarrollo.\n\nNuestra propuesta se basa en proporcionar componentes base maduros que luego adaptamos a las necesidades específicas de tu modelo de negocio.'
);
fs.writeFileSync('README.md', content);
console.log("README updated.");
