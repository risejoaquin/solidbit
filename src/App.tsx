import { FormEvent, useMemo, useState } from 'react';

type ContactState = 'idle' | 'sending' | 'success' | 'error';

type Principle = {
  number: string;
  title: string;
  body: string;
};

type Product = {
  index: string;
  eyebrow: string;
  title: string;
  summary: string;
  points: string[];
  outcome: string;
};

const principles: Principle[] = [
  {
    number: '01',
    title: 'La necesidad precede a la solución',
    body: 'No agregamos tecnología, procesos o complejidad solo porque estén disponibles. Primero demostramos qué problema resuelven y qué valor deben producir.',
  },
  {
    number: '02',
    title: 'La calidad es contextual y medible',
    body: 'Definimos qué atributos importan —correctitud, seguridad, mantenibilidad, rendimiento, resiliencia u otros— y el nivel que exige cada sistema.',
  },
  {
    number: '03',
    title: 'Evidencia antes que afirmación',
    body: '“Debería funcionar” no es un criterio de cierre. Diseñamos pruebas y observabilidad para demostrar qué funciona, bajo qué condiciones y con qué riesgo residual.',
  },
  {
    number: '04',
    title: 'La complejidad debe justificarse',
    body: 'Preferimos la solución más simple que satisfaga correctamente la necesidad. La escalabilidad y la abstracción se incorporan cuando existe una razón real para hacerlo.',
  },
  {
    number: '05',
    title: 'Diagnosticar antes de intervenir',
    body: 'Ante un fallo conservamos evidencia, reproducimos, observamos y comprendemos antes de modificar. Corregir sin causa convierte ingeniería en ensayo y error.',
  },
  {
    number: '06',
    title: 'Responsabilidad y sostenibilidad',
    body: 'Quien decide responde por sus consecuencias. Construimos sistemas y procesos mantenibles sin depender de heroísmo, urgencias permanentes o conocimiento aislado.',
  },
];

const products: Product[] = [
  {
    index: '01',
    eyebrow: 'Comercio digital',
    title: 'Ecommerce completo',
    summary: 'Una base de comercio electrónico full-stack para vender, administrar y operar una tienda digital sin empezar desde cero.',
    points: [
      'Storefront, catálogo, búsqueda y experiencia de compra.',
      'Carrito, checkout e integración segura con medios de pago.',
      'Cuentas, pedidos, seguimiento y comunicación con clientes.',
      'Administración de catálogo, operación comercial y configuración.',
    ],
    outcome: 'Se adapta al modelo de negocio y a la identidad de cada empresa conservando una base técnica ya desarrollada.',
  },
  {
    index: '02',
    eyebrow: 'Operación física + nube',
    title: 'SolidPOS',
    summary: 'Punto de venta offline-first diseñado para continuar operando ante interrupciones de conectividad y sincronizarse posteriormente con la nube.',
    points: [
      'Operación de ventas local incluso con pérdida temporal de Internet.',
      'Persistencia y sincronización diseñadas para evitar duplicaciones y pérdida de operación.',
      'Dashboard administrativo en la nube para gestión y visibilidad del negocio.',
      'Arquitectura preparada para evolucionar la operación sin depender permanentemente de la conexión.',
    ],
    outcome: 'La continuidad del punto de venta deja de depender de que la red esté disponible en cada transacción.',
  },
];

const lifecycle = [
  ['Descubrir', 'Comprender el problema, las personas y el resultado que realmente importa.'],
  ['Definir', 'Convertir la necesidad en requisitos, atributos, restricciones y criterios verificables.'],
  ['Diseñar', 'Comparar alternativas, trade-offs, riesgos y reversibilidad antes de comprometer una solución.'],
  ['Construir', 'Implementar cambios coherentes, trazables y con complejidad proporcional a la necesidad.'],
  ['Comprobar', 'Verificar lo especificado y validar que lo construido resuelva el problema real.'],
  ['Operar', 'Observar, recuperar, aprender y evolucionar utilizando evidencia de uso real.'],
];

const capabilities = [
  {
    title: 'Soluciones de software',
    body: 'Partimos de una necesidad real y la convertimos en un sistema con alcance, criterios de calidad, arquitectura y validación explícitos.',
  },
  {
    title: 'Adaptación de productos',
    body: 'Nuestros productos existentes pueden adaptarse al proceso, identidad y restricciones de una operación concreta sin reconstruir lo que ya está resuelto.',
  },
  {
    title: 'Arquitectura y modernización',
    body: 'Evolucionamos sistemas existentes justificando cada cambio mediante riesgo, costo, atributos de calidad y capacidad de reversión.',
  },
  {
    title: 'Validación y operación',
    body: 'Pruebas, gates, observabilidad, diagnóstico reproducible y despliegues verificables para que el resultado sea demostrable y mantenible.',
  },
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="icon icon-arrow">
      <path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="icon">
      <path d="m4 10.5 3.5 3.5L16 5.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span className={`menu-icon ${open ? 'is-open' : ''}`} aria-hidden="true">
      <span />
      <span />
    </span>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactState, setContactState] = useState<ContactState>('idle');
  const [contactMessage, setContactMessage] = useState('');
  const year = useMemo(() => new Date().getFullYear(), []);

  const closeMenu = () => setMenuOpen(false);

  async function handleContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get('name') || '').trim(),
      email: String(formData.get('email') || '').trim(),
      company: String(formData.get('company') || '').trim(),
      message: String(formData.get('message') || '').trim(),
    };

    setContactState('sending');
    setContactMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(body.error || 'No fue posible enviar la solicitud.');

      setContactState('success');
      setContactMessage('Solicitud recibida. El equipo de SolidBit podrá continuar la conversación desde aquí.');
      form.reset();
    } catch (error) {
      setContactState('error');
      setContactMessage(error instanceof Error ? error.message : 'No fue posible enviar la solicitud.');
    }
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container nav-wrap">
          <a className="brand" href="#inicio" aria-label="SolidBit, inicio" onClick={closeMenu}>
            <img className="brand-logo" src="/solidbitlogoblack.png" alt="" />
            <span>SolidBit</span>
          </a>

          <nav className={`nav-links ${menuOpen ? 'is-open' : ''}`} aria-label="Navegación principal">
            <a href="#empresa" onClick={closeMenu}>Empresa</a>
            <a href="#productos" onClick={closeMenu}>Productos</a>
            <a href="#filosofia" onClick={closeMenu}>Filosofía</a>
            <a href="#metodologia" onClick={closeMenu}>Metodología</a>
            <a href="#contacto" className="nav-cta" onClick={closeMenu}>Hablemos</a>
          </nav>

          <button
            className="menu-button"
            type="button"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </header>

      <main>
        <section id="inicio" className="hero section">
          <div className="hero-grid container">
            <div className="hero-copy reveal">
              <div className="eyebrow"><span className="eyebrow-dot" /> Ingeniería de software orientada a resultados</div>
              <h1>Software de calidad para <span>operar y crecer.</span></h1>
              <p className="hero-lead">
                SolidBit diseña, construye y evoluciona soluciones de software para empresas. Convertimos necesidades reales en sistemas mantenibles, verificables y preparados para evolucionar.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#productos">Conoce nuestras soluciones <ArrowIcon /></a>
                <a className="button button-secondary" href="#contacto">Presenta una necesidad</a>
              </div>
              <div className="hero-proof" aria-label="Principios resumidos">
                <span><CheckIcon /> Necesidad antes que tecnología</span>
                <span><CheckIcon /> Calidad verificable</span>
                <span><CheckIcon /> Decisiones trazables</span>
              </div>
            </div>

            <div className="hero-system" aria-label="Flujo de ingeniería SolidBit">
              <div className="system-orbit orbit-one" />
              <div className="system-orbit orbit-two" />
              <div className="system-core">
                <span className="core-kicker">SOLIDBIT</span>
                <strong>calidad</strong>
                <span>con propósito</span>
              </div>
              <div className="system-node node-a"><span>01</span> Necesidad</div>
              <div className="system-node node-b"><span>02</span> Producto</div>
              <div className="system-node node-c"><span>03</span> Evidencia</div>
              <div className="system-node node-d"><span>04</span> Evolución</div>
            </div>
          </div>
        </section>

        <section className="signal-strip" aria-label="Proceso esencial SolidBit">
          <div className="container signal-flow">
            {['Comprender', 'Justificar', 'Diseñar', 'Construir', 'Comprobar', 'Aprender'].map((item, index) => (
              <div className="signal-item" key={item}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{item}</strong>
              </div>
            ))}
          </div>
        </section>

        <section id="empresa" className="section company-section">
          <div className="container company-grid">
            <div>
              <p className="section-kicker">SolidBit</p>
              <h2>Construimos soluciones. El criterio define cómo.</h2>
            </div>
            <div className="company-copy">
              <p className="company-lead">
                Somos una empresa de desarrollo de software enfocada en resolver problemas de operación y crecimiento con productos propios y soluciones adaptables a cada negocio.
              </p>
              <p>
                No vendemos complejidad por sí misma. Antes de decidir una arquitectura, una tecnología o una automatización, identificamos qué necesidad debe satisfacerse, qué atributos importan y qué evidencia permitirá comprobar el resultado.
              </p>
              <div className="company-values">
                <span>Calidad antes que apariencia de avance.</span>
                <span>Simplicidad mientras satisfaga la necesidad.</span>
                <span>Responsabilidad sobre cada decisión.</span>
              </div>
            </div>
          </div>
        </section>

        <section id="productos" className="section products-section">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <p className="section-kicker">Productos</p>
                <h2>Dos soluciones construidas para problemas concretos.</h2>
              </div>
              <p>
                Cada producto representa una base tecnológica completa que puede adaptarse al contexto de una empresa sin obligarla a empezar desde una hoja en blanco.
              </p>
            </div>

            <div className="products-grid">
              {products.map((product) => (
                <article className="product-card" key={product.title}>
                  <div className="product-head">
                    <span className="product-index">{product.index}</span>
                    <span className="product-eyebrow">{product.eyebrow}</span>
                  </div>
                  <h3>{product.title}</h3>
                  <p className="product-summary">{product.summary}</p>
                  <div className="product-points">
                    {product.points.map((point) => (
                      <span key={point}><CheckIcon /> {point}</span>
                    ))}
                  </div>
                  <div className="product-outcome">
                    <span>Resultado</span>
                    <p>{product.outcome}</p>
                  </div>
                  <a href="#contacto" className="product-link">Solicitar información <ArrowIcon /></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="filosofia" className="section philosophy-section">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <p className="section-kicker">Nuestra filosofía</p>
                <h2>La calidad no se declara. Se diseña y se comprueba.</h2>
              </div>
              <p>
                Nuestra forma de trabajar busca que cada pieza del sistema pueda explicar por qué existe, qué riesgo controla y qué evidencia demuestra que cumple su función.
              </p>
            </div>

            <div className="principles-grid">
              {principles.map((principle) => (
                <article className="principle-card" key={principle.number}>
                  <div className="principle-number">{principle.number}</div>
                  <h3>{principle.title}</h3>
                  <p>{principle.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section decision-section">
          <div className="container decision-grid">
            <div className="decision-copy">
              <p className="section-kicker">Modelo de decisión</p>
              <h2>La tecnología aparece al final de una cadena de razonamiento.</h2>
              <p>
                Una herramienta puede ser excelente y aun así ser incorrecta para un problema concreto. Por eso separamos necesidad, atributos, restricciones, riesgo y alternativas antes de comprometer una implementación.
              </p>
              <div className="decision-note">
                <span>Regla</span>
                <p>La profundidad del análisis debe ser proporcional al impacto, incertidumbre y costo de revertir una decisión.</p>
              </div>
            </div>

            <div className="decision-diagram" aria-label="Necesidad a evidencia">
              {[
                ['Necesidad', '¿Qué problema merece resolverse?'],
                ['Atributos', '¿Qué propiedades necesita la solución?'],
                ['Restricciones', '¿Dentro de qué límites debemos decidir?'],
                ['Alternativas', '¿Qué opciones satisfacen el contexto?'],
                ['Decisión', '¿Qué trade-off aceptamos y por qué?'],
                ['Evidencia', '¿Cómo demostraremos que funcionó?'],
              ].map(([title, body], index) => (
                <div className="diagram-step" key={title}>
                  <div className="step-index">{index + 1}</div>
                  <div><strong>{title}</strong><span>{body}</span></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="metodologia" className="section lifecycle-section">
          <div className="container">
            <div className="section-heading">
              <p className="section-kicker">Metodología SolidBit</p>
              <h2>Un ciclo de vida pensado para decidir, comprobar y aprender.</h2>
              <p className="section-intro">
                Las etapas no son casillas administrativas. Cada una reduce una forma distinta de incertidumbre y deja conocimiento suficiente para que la siguiente decisión parta de un estado confiable.
              </p>
            </div>

            <div className="lifecycle-grid">
              {lifecycle.map(([title, body], index) => (
                <article className="lifecycle-card" key={title}>
                  <div className="lifecycle-top">
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <div className="lifecycle-line" />
                  </div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>

            <div className="loop-panel">
              <div className="loop-copy">
                <span className="loop-label">El ciclo operativo</span>
                <h3>PASS no es una declaración. Es una conclusión.</h3>
                <p>Cuando la evidencia no cumple los criterios, no maquillamos la prueba ni avanzamos por inercia: conservamos el fallo, diagnosticamos, corregimos y volvemos a verificar.</p>
              </div>
              <div className="loop-visual" aria-label="Ciclo PASS o diagnóstico">
                <div className="loop-row">
                  <span>Objetivo</span><i>→</i><span>Implementación</span><i>→</i><span>Verificación</span>
                </div>
                <div className="loop-branch">
                  <div className="loop-pass"><strong>PASS</strong><small>Nueva baseline</small></div>
                  <div className="loop-fail"><strong>FAIL</strong><small>Diagnosticar → corregir → repetir</small></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="capacidades" className="section capabilities-section">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <p className="section-kicker">Qué hacemos</p>
                <h2>De una necesidad al software que la sostiene.</h2>
              </div>
              <p>
                Podemos partir de un producto existente, adaptar nuestras soluciones o diseñar una nueva cuando el problema realmente lo requiere.
              </p>
            </div>

            <div className="capabilities-grid">
              {capabilities.map((capability, index) => (
                <article className="capability-card" key={capability.title}>
                  <span>0{index + 1}</span>
                  <h3>{capability.title}</h3>
                  <p>{capability.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section proof-section">
          <div className="container proof-grid">
            <div>
              <p className="section-kicker">Caso interno</p>
              <h2>La metodología también se aplica a SolidBit.</h2>
            </div>
            <div className="proof-copy">
              <p>
                Esta landing parte de un ecommerce completo de la propia empresa. Cuando cambió su necesidad, no conservamos pagos, carrito, autenticación y administración dentro del sitio corporativo solo porque ya existían: redefinimos la superficie según el nuevo propósito.
              </p>
              <p>
                El resultado es también una prueba del método: primero se corrige la necesidad, después se decide qué conservar, qué retirar y cómo demostrar que la nueva solución funciona.
              </p>
            </div>
          </div>
        </section>

        <section id="contacto" className="section contact-section">
          <div className="container contact-grid">
            <div className="contact-copy">
              <p className="section-kicker">Hablemos de tu operación</p>
              <h2>No necesitas llegar con la tecnología decidida.</h2>
              <p>
                Cuéntanos qué quieres conseguir, qué te está limitando y qué no puedes permitirte perder. Desde ahí determinamos si uno de nuestros productos encaja o si la necesidad requiere una solución diferente.
              </p>
              <div className="contact-points">
                <span><CheckIcon /> Ecommerce completo adaptable</span>
                <span><CheckIcon /> SolidPOS offline-first</span>
                <span><CheckIcon /> Desarrollo y evolución de software</span>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleContact}>
              <div className="form-row">
                <label>
                  <span>Nombre</span>
                  <input name="name" autoComplete="name" required maxLength={120} placeholder="Tu nombre" />
                </label>
                <label>
                  <span>Correo</span>
                  <input name="email" type="email" autoComplete="email" required maxLength={180} placeholder="nombre@empresa.com" />
                </label>
              </div>
              <label>
                <span>Empresa <em>opcional</em></span>
                <input name="company" autoComplete="organization" maxLength={160} placeholder="Tu organización" />
              </label>
              <label>
                <span>¿Qué necesitas resolver?</span>
                <textarea name="message" required minLength={20} maxLength={4000} rows={6} placeholder="Describe el problema, el resultado que buscas y cualquier restricción importante." />
              </label>
              <button className="button button-primary submit-button" type="submit" disabled={contactState === 'sending'}>
                {contactState === 'sending' ? 'Enviando…' : 'Presentar necesidad'}
                {contactState !== 'sending' && <ArrowIcon />}
              </button>
              {contactMessage && (
                <p className={`form-status ${contactState}`} role="status">{contactMessage}</p>
              )}
              <p className="form-hint">Las credenciales del canal de contacto permanecen exclusivamente del lado del servidor.</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <a className="brand" href="#inicio" aria-label="SolidBit, inicio">
              <img className="brand-logo" src="/solidbitlogoblack.png" alt="" />
              <span>SolidBit</span>
            </a>
            <p>Soluciones de software construidas con criterio, calidad y evidencia.</p>
          </div>
          <div className="footer-links">
            <a href="#productos">Productos</a>
            <a href="#filosofia">Filosofía</a>
            <a href="#metodologia">Metodología</a>
            <a href="#contacto">Contacto</a>
          </div>
          <p className="footer-copy">© {year} SolidBit. Ingeniería de software con propósito.</p>
        </div>
      </footer>
    </div>
  );
}
