const fs = require('fs');

let code = fs.readFileSync('src/pages/store/HomePage.tsx', 'utf-8');

// Update Hero Title & Description
code = code.replace(
  /Construye software <br className="hidden md:block"\/>\s*<span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white\/40">a la velocidad del pensamiento\.<\/span>/g,
  'Soluciones prefabricadas <br className="hidden md:block"/>\n            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">listas para personalizarse.</span>'
);

code = code.replace(
  /Soluciones de software de nivel empresarial diseñadas para equipos modernos\.\s*Optimiza tu flujo de trabajo con nuestro conjunto de herramientas avanzadas y una infraestructura robusta\./g,
  'Adquiere componentes de software sólidos y prefabricados que adaptamos a tus necesidades específicas. Acelera tu tiempo de comercialización sin sacrificar calidad ni escalabilidad.'
);

// Update About Section
code = code.replace(
  /En Solidbit, somos un equipo de ingenieros, arquitectos y diseñadores dedicados a construir\s*el pilar tecnológico de las empresas modernas\. Creemos que el software debe ser una ventaja\s*competitiva, no un centro de costos o una fuente de deuda técnica\./g,
  'En Solidbit, desarrollamos y proveemos soluciones de software prefabricadas de grado empresarial. Nuestro enfoque te permite adquirir una base tecnológica probada y robusta, que luego personalizamos para que se ajuste exactamente a las necesidades de tu modelo de negocio.'
);

code = code.replace(
  /Diseñamos y vendemos soluciones de software de grado empresarial\. Desde módulos core de infraestructura\s*hasta herramientas de desarrollo especializadas\. Todo nuestro software está diseñado bajo tres principios inquebrantables:\s*<strong className="text-white font-medium"> Confiabilidad, Escalabilidad y Mantenibilidad\.<\/strong>/g,
  'Creamos productos de software base que actúan como aceleradores para tu empresa. En lugar de empezar desde cero, adquieres una solución madura que nuestro equipo adapta, configura y extiende para que quede lista para usarse en producción.'
);

fs.writeFileSync('src/pages/store/HomePage.tsx', code);
console.log("Updated HomePage text.");
