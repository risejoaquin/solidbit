import { FormEvent, useMemo, useState } from 'react';

const instagramUrl = 'https://www.instagram.com/solidbitmx/';
const phoneUrl = 'tel:+526623492970';
const phoneDisplay = '662 349 2970';

type ContactState = 'idle' | 'sending' | 'success' | 'error';

type Product = {
  index: string;
  eyebrow: string;
  title: string;
  summary: string;
  points: string[];
  outcome: string;
};

const products: Product[] = [
  {
    index: '01',
    eyebrow: 'Comercio digital',
    title: 'Ecommerce completo',
    summary: 'Una tienda en línea con catálogo, carrito, cobro y administración de pedidos.',
    points: [
      'Catálogo y búsqueda de productos.',
      'Carrito, checkout e integración segura con medios de pago.',
      'Cuentas, pedidos, seguimiento y comunicación con clientes.',
      'Administración de catálogo y operación comercial.',
    ],
    outcome: 'Una experiencia de compra digital preparada para el modelo de negocio y la identidad de cada empresa.',
  },
  {
    index: '02',
    eyebrow: 'Operación física + nube',
    title: 'SolidPOS',
    summary: 'Punto de venta para registrar ventas incluso cuando se pierde temporalmente la conexión.',
    points: [
      'Operación local sin internet durante una interrupción.',
      'Persistencia y sincronización para reducir duplicaciones.',
      'Panel administrativo en la nube.',
    ],
    outcome: 'La operación de caja puede continuar y sincronizarse cuando regresa la conexión.',
  },
];

const lifecycle = [
  ['Entendemos el reto', 'Revisamos cómo trabaja tu negocio, qué quieres resolver y qué herramientas ya utilizas.'],
  ['Definimos el alcance', 'Te presentamos las funciones, integraciones, tiempos y costo antes de empezar.'],
  ['Construimos contigo', 'Desarrollamos y revisamos avances con ejemplos reales de tu operación.'],
  ['Entregamos y acompañamos', 'Validamos el resultado contigo y acordamos cómo se atenderán soporte y mejoras.'],
];

const services = [
  {
    number: '01',
    label: 'Presencia y ventas',
    title: 'Haz que te encuentren y entiendan lo que ofreces.',
    body: 'Landing pages, sitios corporativos y tiendas en línea con una experiencia clara en celular y computadora.',
    tags: ['Landing pages', 'Ecommerce'],
  },
  {
    number: '02',
    label: 'Atención y seguimiento',
    title: 'Mantén las conversaciones de tus clientes en movimiento.',
    body: 'Automatizaciones para WhatsApp, Instagram y Facebook, además de CRM para organizar contactos y pendientes.',
    tags: ['Automatización', 'CRM'],
  },
  {
    number: '03',
    label: 'Operación y control',
    title: 'Simplifica las tareas que hoy te quitan tiempo.',
    body: 'Software a medida, sistemas conectados, inventario, ventas internas y herramientas para tu operación diaria.',
    tags: ['Software a medida', 'Integraciones'],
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
    <span className={'menu-icon ' + (open ? 'is-open' : '')} aria-hidden="true">
      <span />
      <span />
    </span>
  );
}

function HeroVisual() {
  return (
    <div className="hero-art" role="img" aria-label="Ilustración conceptual de los servicios digitales de SolidBit">
      <span className="art-label">VISTA ILUSTRATIVA · SOLIDBIT</span>
      <div className="hero-window">
        <div className="window-top">
          <div className="window-brand">
            <span className="window-brand-mark">S</span>
            SOLIDBIT
          </div>
          <span>ESPACIO DE TRABAJO</span>
          <span className="window-status">EN LÍNEA</span>
        </div>
        <div className="window-intro">
          <small>Todo conectado a tu forma de trabajar</small>
          <strong>Tu negocio, listo para avanzar.</strong>
          <p>Una experiencia digital pensada alrededor de tus clientes y tu operación.</p>
        </div>
        <div className="window-cards">
          <div className="window-card">
            <div className="window-card-top"><span className="window-icon">W</span><span>ATENCIÓN</span></div>
            <strong>WhatsApp y redes</strong>
            <p>Conversaciones y seguimiento</p>
          </div>
          <div className="window-card">
            <div className="window-card-top"><span className="window-icon">E</span><span>VENTAS</span></div>
            <strong>Tu tienda en línea</strong>
            <p>Catálogo, carrito y pedidos</p>
          </div>
          <div className="window-card">
            <div className="window-card-top"><span className="window-icon">C</span><span>GESTIÓN</span></div>
            <strong>CRM a tu medida</strong>
            <p>Contactos y tareas pendientes</p>
          </div>
          <div className="window-card">
            <div className="window-card-top"><span className="window-icon">P</span><span>OPERACIÓN</span></div>
            <strong>Sistemas conectados</strong>
            <p>Herramientas para el día a día</p>
          </div>
        </div>
        <div className="window-footer">
          <strong>Una solución. Tu manera de trabajar.</strong>
          <span>Diseñada contigo</span>
        </div>
      </div>
      <div className="visual-float one"><span className="visual-float-mark">↗</span><span>Una idea que toma forma</span></div>
      <div className="visual-float two"><span className="visual-float-mark">✓</span><span>Desarrollo a la medida</span></div>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactState, setContactState] = useState<ContactState>('idle');
  const [contactMessage, setContactMessage] = useState('');
  const year = useMemo(() => new Date().getFullYear(), []);

  const closeMenu = () => setMenuOpen(false);

  function handleContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const company = String(formData.get('company') || '').trim();
    const message = String(formData.get('message') || '').trim();
    const whatsappMessage = [
      'Hola, soy ' + name + '.',
      'Mi correo es ' + email + '.',
      company ? 'Mi empresa es ' + company + '.' : '',
      '',
      'Quiero resolver: ' + message,
    ].filter(Boolean).join('\n');
    const whatsappUrl = 'https://wa.me/526623492970?text=' + encodeURIComponent(whatsappMessage);

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setContactState('success');
    setContactMessage('Se abrió WhatsApp con tu consulta. Revísala y envíala desde esa aplicación.');
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container nav-wrap">
          <a className="brand" href="#inicio" aria-label="SolidBit, inicio" onClick={closeMenu}>
            <img className="brand-logo" src="/solidbitlogoblack.png" alt="" />
            <span>SolidBit</span>
          </a>

          <nav id="main-navigation" className={'nav-links ' + (menuOpen ? 'is-open' : '')} aria-label="Navegación principal">
            <a href="#soluciones" onClick={closeMenu}>Soluciones</a>
            <a href="#productos" onClick={closeMenu}>Productos</a>
            <a href="#proceso" onClick={closeMenu}>Cómo trabajamos</a>
            <a href="#empresa" onClick={closeMenu}>Empresa</a>
            <a href="#contacto" className="nav-cta" onClick={closeMenu}>Hablemos</a>
          </nav>

          <button
            className="menu-button"
            type="button"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen((value) => !value)}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </header>

      <main>
        <section id="inicio" className="hero section">
          <div className="hero-grid container">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-dot" /> TECNOLOGÍA PARA NEGOCIOS REALES</div>
              <h1>Más que presencia digital.<span>Una operación que sí conecta.</span></h1>
              <p className="hero-lead">
                Diseñamos landing pages, tiendas en línea, automatizaciones y software a medida para ayudar a tu negocio a atraer clientes y trabajar mejor.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#contacto">Platiquemos de tu proyecto <ArrowIcon /></a>
                <a className="button button-secondary" href="#soluciones">Explorar soluciones</a>
              </div>
            </div>
            <HeroVisual />
          </div>
        </section>

        <section className="trust-strip" aria-label="Cómo trabaja SolidBit">
          <div className="container">
            <p className="trust-caption">SolidBit · Sonora, México</p>
            <span className="trust-item"><i /> Atención directa</span>
            <span className="trust-item"><i /> Soluciones a tu medida</span>
            <span className="trust-item"><i /> De la idea a la entrega</span>
          </div>
        </section>

        <section id="soluciones" className="section capabilities-section">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <p className="section-kicker">Lo que podemos resolver</p>
                <h2>Tecnología con un objetivo claro.</h2>
              </div>
              <p>
                Empezamos por entender qué necesita tu negocio. Después elegimos contigo las herramientas y el alcance adecuados.
              </p>
            </div>
            <div className="capabilities-grid">
              {services.map((service) => (
                <article className="capability-card" key={service.number}>
                  <span>{service.number}</span>
                  <p className="capability-label">{service.label}</p>
                  <h3>{service.title}</h3>
                  <p>{service.body}</p>
                  <div className="capability-tags">
                    {service.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="productos" className="section products-section">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <p className="section-kicker">Productos SolidBit</p>
                <h2>Una base sólida para crecer.</h2>
              </div>
              <p>
                Partimos de productos que ya tienen una base funcional y los adaptamos a las necesidades de tu operación.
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
                    <span>Qué aporta</span>
                    <p>{product.outcome}</p>
                  </div>
                  <a href="#contacto" className="product-link">Solicitar información <ArrowIcon /></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="proceso" className="section lifecycle-section">
          <div className="container">
            <div className="section-heading">
              <p className="section-kicker">Un proceso claro</p>
              <h2>Sabes qué sigue en cada etapa.</h2>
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
          </div>
        </section>

        <section id="empresa" className="section company-section">
          <div className="container company-grid">
            <div>
              <p className="section-kicker">Quiénes somos</p>
              <h2>Software pensado desde tu operación.</h2>
            </div>
            <div className="company-copy">
              <p className="company-lead">En SolidBit desarrollamos tecnología para negocios que quieren mejorar su presencia y su forma de trabajar.</p>
              <p>Podemos crear algo nuevo o ayudarte a aprovechar mejor los sistemas que ya tienes. El objetivo es que cada decisión responda a una necesidad concreta de tu empresa.</p>
            </div>
          </div>
        </section>

        <section id="contacto" className="section contact-section">
          <div className="container contact-grid">
            <div className="contact-copy">
              <p className="section-kicker">Hablemos de tu proyecto</p>
              <h2>Cuéntanos qué quieres mejorar.</h2>
              <p>
                Comparte qué necesita tu negocio, qué herramientas usas y qué resultado buscas. Con esa información podemos conversar sobre el alcance adecuado.
              </p>
              <div className="contact-channels">
                <a className="button button-primary" href="https://wa.me/526623492970" target="_blank" rel="noreferrer">WhatsApp · 662 349 2970 <ArrowIcon /></a>
                <a className="button button-secondary" href={instagramUrl} target="_blank" rel="noreferrer">Instagram · @solidbitmx</a>
                <a className="button button-secondary" href={phoneUrl}>Llamar al {phoneDisplay}</a>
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
                {contactState === 'sending' ? 'Abriendo WhatsApp…' : 'Continuar por WhatsApp'}
                {contactState !== 'sending' && <ArrowIcon />}
              </button>
              {contactMessage && (
                <p className={'form-status ' + contactState} role="status">{contactMessage}</p>
              )}
              <p className="form-hint">Al continuar se abrirá WhatsApp con tu mensaje para que lo revises y decidas si enviarlo.</p>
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
            <p>Tecnología que conecta tu negocio.</p>
          </div>
          <div className="footer-links">
            <a href="#soluciones">Soluciones</a>
            <a href="#productos">Productos</a>
            <a href="#proceso">Cómo trabajamos</a>
            <a href="#contacto">Contacto</a>
            <a href={instagramUrl} target="_blank" rel="noreferrer">Instagram</a>
            <a href={phoneUrl}>{phoneDisplay}</a>
          </div>
          <p className="footer-copy">© {year} SolidBit. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
