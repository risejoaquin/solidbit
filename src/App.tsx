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
      'Administración de catálogo, operación comercial y configuración.',
    ],
    outcome: 'Se adapta al modelo de negocio y a la identidad de cada empresa conservando una base técnica ya desarrollada.',
  },
  {
    index: '02',
    eyebrow: 'Operación física + nube',
    title: 'SolidPOS',
    summary: 'Punto de venta que registra ventas sin internet y sincroniza los datos cuando vuelve la conexión.',
    points: [
      'Operación de ventas local incluso con pérdida temporal de Internet.',
      'Persistencia y sincronización diseñadas para evitar duplicaciones y pérdida de operación.',
      'Panel administrativo en la nube.',
    ],
    outcome: 'La continuidad del punto de venta deja de depender de que la red esté disponible en cada transacción.',
  },
];

const lifecycle = [
  ['Alcance y tiempos', 'Revisamos cómo trabajas hoy. Con las funciones, los accesos y las integraciones definidos, te damos una cotización y un plazo estimado antes de empezar.'],
  ['Desarrollo y pruebas', 'Si el proyecto se divide en etapas, revisamos los avances contigo. Probamos las funciones con ejemplos de tu operación.'],
  ['Entrega', 'Revisamos el sistema contigo y acordamos cómo se atenderán el soporte y los cambios.'],
];

const services = [
  { title: 'Tiendas en línea (e-commerce)', body: 'Muestra tu catálogo, cobra en línea y consulta tus pedidos en un panel. Configuramos las opciones de entrega o recolección que use tu negocio.' },
  { title: 'Landing pages', body: 'Presenta tu negocio o un servicio en una página pensada para celular, con una forma clara de pedir información o una cotización.' },
  { title: 'Automatización de redes sociales', body: 'Automatiza respuestas y toma de pedidos en WhatsApp, Instagram y Facebook Messenger. El equipo puede tomar la conversación cuando haga falta.' },
  { title: 'CRM a medida', body: 'Organiza contactos, conversaciones y pendientes en un panel. Consulta qué se habló con cada cliente y a quién le toca darle seguimiento.' },
  { title: 'Desarrollo de software a medida', body: 'Creamos herramientas para tareas que hoy haces en hojas de cálculo o por mensajes: control de inventario, registro de ventas o reportes internos, por ejemplo.' },
  { title: 'Integraciones y mejoras', body: 'Conectamos sistemas que ya usas, como una tienda en línea y un sistema de inventario. También podemos mejorar una parte de tu software sin reemplazar todo.' },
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
      if (!response.ok) throw new Error(response.status === 503 ? 'El formulario no está disponible en este momento. Puedes escribirnos por Instagram o llamarnos.' : body.error || 'No fue posible enviar la solicitud.');

      setContactState('success');
      setContactMessage('Recibimos tu consulta. Te responderemos al correo que nos dejaste.');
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

          <nav id="main-navigation" className={`nav-links ${menuOpen ? 'is-open' : ''}`} aria-label="Navegación principal">
            <a href="#empresa" onClick={closeMenu}>Empresa</a>
            <a href="#servicios" onClick={closeMenu}>Servicios</a>
            <a href="#productos" onClick={closeMenu}>Productos</a>
            <a href="#metodologia" onClick={closeMenu}>Metodología</a>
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
            <div className="hero-copy reveal">
              <div className="eyebrow"><span className="eyebrow-dot" /> DESDE EMPALME, SONORA</div>
              <h1>Soluciones de software <span>para tu negocio.</span></h1>
              <p className="hero-lead">
                Creamos tiendas en línea, landing pages, automatizaciones y CRM. Si tu negocio necesita algo distinto, también desarrollamos software a medida.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#servicios">Ver servicios <ArrowIcon /></a>
                <a className="button button-secondary" href="#contacto">Cuéntanos tu proyecto</a>
              </div>
            </div>

            <div className="hero-art" aria-hidden="true">
              <svg viewBox="0 0 440 450" preserveAspectRatio="xMidYMid slice" focusable="false">
                <rect width="440" height="450" fill="#eadfcd" />
                <circle cx="301" cy="149" r="86" fill="#edb37a" />
                <path fill="#aeaa98" d="M0 312L114 195l74 74 97-111 155 137v155H0z" />
                <path fill="#666b69" d="M440 270L340 187l-76 47-55 89 116-36 115 23z" />
                <path fill="#f8f0de" d="M0 324l114-129 13 83 61-9-89 69z" />
                <path fill="#263dd0" d="M0 378l122-49 84 49 110-88 124 48v112H0z" />
                <path fill="#202534" d="M0 423l132-28 93 55H0zM282 450l105-71 53 14v57z" />
                <path d="M109 450l50-32 38-6 22-24m-51 62 42-28 36-12 23-25" stroke="#f4ebda" strokeWidth="2" fill="none" />
              </svg>
              <span className="art-label">SOLIDBIT / SONORA</span>
            </div>
          </div>
        </section>

        <section id="servicios" className="section capabilities-section">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <p className="section-kicker">Servicios</p>
                <h2>Soluciones para tu negocio</h2>
              </div>
              <p>
                Puedes empezar con un solo servicio. Si ya tienes un sistema, revisamos cómo aprovecharlo.
              </p>
            </div>

            <div className="capabilities-grid">
              {services.map((service, index) => (
                <article className="capability-card" key={service.title}>
                  <span>0{index + 1}</span>
                  <h3>{service.title}</h3>
                  <p>{service.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="empresa" className="section company-section">
          <div className="container company-grid">
            <div>
              <p className="section-kicker">SolidBit</p>
              <h2>Quiénes somos</h2>
            </div>
            <div className="company-copy">
              <p className="company-lead">En SolidBit desarrollamos software para negocios. Podemos crear un sistema desde cero o mejorar el que ya usas.</p>
              <p>Antes de entregar, probamos el sistema contigo usando ejemplos de tu operación: una compra en línea, un pedido por WhatsApp o el seguimiento de un cliente.</p>
            </div>
          </div>
        </section>

        <section id="productos" className="section products-section">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <p className="section-kicker">Productos</p>
                <h2>Productos de SolidBit</h2>
              </div>
              <p>
                Contamos con una base de tienda en línea y un punto de venta que podemos adaptar a tu operación.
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

        <section id="metodologia" className="section lifecycle-section">
          <div className="container">
            <div className="section-heading">
              <p className="section-kicker">Metodología SolidBit</p>
              <h2>Cómo trabajamos</h2>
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

        <section id="contacto" className="section contact-section">
          <div className="container contact-grid">
            <div className="contact-copy">
              <p className="section-kicker">Hablemos de tu operación</p>
              <h2>Cuéntanos qué necesita tu negocio</h2>
              <p>
                Dinos qué quieres resolver y qué herramientas usas hoy. Así podemos proponerte un alcance que tenga sentido para tu negocio.
              </p>
              <div className="contact-channels">
                <a className="button button-primary" href={instagramUrl}>Instagram · @solidbitmx <ArrowIcon /></a>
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
                {contactState === 'sending' ? 'Enviando…' : 'Enviar consulta'}
                {contactState !== 'sending' && <ArrowIcon />}
              </button>
              {contactMessage && (
                <p className={`form-status ${contactState}`} role="status">{contactMessage}</p>
              )}
              <p className="form-hint">Usaremos tu correo para responder a esta consulta.</p>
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
            <p>Desarrollo de software para negocios.</p>
          </div>
          <div className="footer-links">
            <a href="#productos">Productos</a>
            <a href="#servicios">Servicios</a>
            <a href="#metodologia">Metodología</a>
            <a href="#contacto">Contacto</a>
            <a href={instagramUrl}>Instagram</a>
            <a href={phoneUrl}>{phoneDisplay}</a>
          </div>
          <p className="footer-copy">© {year} SolidBit.</p>
        </div>
      </footer>
    </div>
  );
}
