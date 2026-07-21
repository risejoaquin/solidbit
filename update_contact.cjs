const fs = require('fs');

const code = `import React, { useState } from 'react';
import { SEO } from '../../components/SEO';
import { toast } from 'react-hot-toast';
import { useStoreConfig } from '../../hooks/useStoreConfig';
import { StoreHeader } from '../../components/storefront/StoreHeader';
import { Terminal } from 'lucide-react';

export function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { data: store } = useStoreConfig();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (!res.ok) throw new Error('Failed to send message');
      toast.success('Mensaje enviado. Nuestro equipo de soporte te contactará pronto.', { style: { background: '#333', color: '#fff' }});
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      toast.error('Error al enviar el mensaje. Inténtalo más tarde.', { style: { background: '#333', color: '#fff' }});
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <SEO title="Soporte | Solidbit" />
      <div className="min-h-screen flex flex-col bg-[#000] text-[#ededed] font-sans selection:bg-white/30 selection:text-white">
        <StoreHeader backButton />
        <main className="flex-1 w-full max-w-4xl mx-auto px-6 py-20 flex flex-col items-center justify-center">
          <div className="w-full text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/5 border border-white/10 mb-6">
              <Terminal size={32} className="text-white" strokeWidth={1.5} />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Soporte Técnico</h1>
            <p className="text-white/50 text-lg max-w-xl mx-auto font-light">
              Ponte en contacto con nuestro equipo de ingeniería. Estamos aquí para ayudarte a implementar y escalar tu infraestructura de software.
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="w-full max-w-2xl bg-[#050505] p-8 md:p-10 rounded-2xl border border-white/10">
            <div className="mb-6">
              <label className="block text-xs font-mono text-white/50 mb-2 uppercase tracking-wider">Nombre Completo</label>
              <input 
                required
                type="text" 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                className="w-full p-4 bg-[#111] border border-white/10 text-white rounded-xl focus:ring-1 focus:ring-white/30 focus:border-white/30 outline-none transition-all placeholder:text-white/20"
                placeholder="Ingresa tu nombre"
              />
            </div>
            <div className="mb-6">
              <label className="block text-xs font-mono text-white/50 mb-2 uppercase tracking-wider">Correo Electrónico Empresarial</label>
              <input 
                required
                type="email" 
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
                className="w-full p-4 bg-[#111] border border-white/10 text-white rounded-xl focus:ring-1 focus:ring-white/30 focus:border-white/30 outline-none transition-all placeholder:text-white/20"
                placeholder="nombre@empresa.com"
              />
            </div>
            <div className="mb-10">
              <label className="block text-xs font-mono text-white/50 mb-2 uppercase tracking-wider">Detalles de la Consulta</label>
              <textarea 
                required
                rows={5}
                value={formData.message}
                onChange={e => setFormData({...formData, message: e.target.value})}
                className="w-full p-4 bg-[#111] border border-white/10 text-white rounded-xl focus:ring-1 focus:ring-white/30 focus:border-white/30 outline-none resize-none transition-all placeholder:text-white/20"
                placeholder="Describe cómo podemos ayudarte o los requerimientos de tu proyecto..."
              />
            </div>
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full py-4 bg-white text-black rounded-xl font-medium transition-colors hover:bg-white/90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Procesando...' : 'Enviar Solicitud'}
            </button>
          </form>
        </main>
      </div>
    </>
  );
}
`;

fs.writeFileSync('src/pages/legal/ContactPage.tsx', code);
