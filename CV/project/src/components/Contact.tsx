import { motion } from 'framer-motion';
import { useState } from 'react';
import { Send, Mail, MessageSquare, MapPin, Phone, User, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { Section, SectionHeading } from './Section';
import { personalInfo, socialLinks } from '@/data/portfolio';

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMessage('');

    const formElement = e.currentTarget;
    const formData = new FormData(formElement);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          company: formData.get('company') ?? '',
        }),
      });

      const result = (await response.json()) as { error?: string };
      if (!response.ok) {
        throw new Error(result.error ?? 'No pudimos enviar el mensaje.');
      }

      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    } catch (error) {
      setStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'No pudimos enviar el mensaje.');
    }
  };

  return (
    <Section id="contacto">
      <SectionHeading
        eyebrow="// contacto"
        title="Contacto"
        subtitle="¿Tienes un proyecto en mente? Hablemos"
      />

      <div className="grid lg:grid-cols-5 gap-8">
        {/* Left: Contact info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 space-y-4"
        >
          <div className="glass-card p-6 flex items-center gap-4 group hover:border-primary-500/40 transition-all duration-500">
            <div className="w-12 h-12 rounded-xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <MapPin className="w-5 h-5 text-primary-400" />
            </div>
            <div>
              <p className="text-xs text-neutral-500 uppercase tracking-wide font-mono">Ubicación</p>
              <p className="text-white font-medium">{personalInfo.location}</p>
            </div>
          </div>

          <a href={`mailto:${personalInfo.email}`} className="glass-card p-6 flex items-center gap-4 group hover:border-primary-500/40 transition-all duration-500 block">
            <div className="w-12 h-12 rounded-xl bg-accent-500/10 border border-accent-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Mail className="w-5 h-5 text-accent-400" />
            </div>
            <div>
              <p className="text-xs text-neutral-500 uppercase tracking-wide font-mono">Correo</p>
              <p className="text-white font-medium break-all">{personalInfo.email}</p>
            </div>
          </a>

          <a href={socialLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="glass-card p-6 flex items-center gap-4 group hover:border-primary-500/40 transition-all duration-500 block">
            <div className="w-12 h-12 rounded-xl bg-success-500/10 border border-success-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Phone className="w-5 h-5 text-success-400" />
            </div>
            <div>
              <p className="text-xs text-neutral-500 uppercase tracking-wide font-mono">Teléfono</p>
              <p className="text-white font-medium">{personalInfo.phone}</p>
            </div>
          </a>

          {/* Quick action buttons */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <a
              href={socialLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary justify-center text-sm"
            >
              <Phone className="w-4 h-4" />
              WhatsApp
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="btn-secondary justify-center text-sm"
            >
              <Mail className="w-4 h-4" />
              Email
            </a>
          </div>
        </motion.div>

        {/* Right: Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-3"
        >
          <form onSubmit={handleSubmit} className="glass-card p-6 md:p-8 space-y-5">
            {/* Name */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-neutral-300 mb-2">
                <User className="w-4 h-4 text-primary-400" />
                Nombre
              </label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={100}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Tu nombre"
                className="w-full px-4 py-3 rounded-xl bg-neutral-800/60 border border-neutral-700/60 text-white placeholder-neutral-600 font-sans transition-all duration-300 focus:outline-none focus:border-primary-500/50 focus:bg-neutral-800"
              />
            </div>

            {/* Email */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-neutral-300 mb-2">
                <Mail className="w-4 h-4 text-primary-400" />
                Correo
              </label>
              <input
                type="email"
                required
                maxLength={254}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="tu@correo.com"
                className="w-full px-4 py-3 rounded-xl bg-neutral-800/60 border border-neutral-700/60 text-white placeholder-neutral-600 font-sans transition-all duration-300 focus:outline-none focus:border-primary-500/50 focus:bg-neutral-800"
              />
            </div>

            {/* Message */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-neutral-300 mb-2">
                <MessageSquare className="w-4 h-4 text-primary-400" />
                Mensaje
              </label>
              <textarea
                required
                minLength={10}
                maxLength={5000}
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Cuéntame sobre tu proyecto..."
                className="w-full px-4 py-3 rounded-xl bg-neutral-800/60 border border-neutral-700/60 text-white placeholder-neutral-600 font-sans transition-all duration-300 focus:outline-none focus:border-primary-500/50 focus:bg-neutral-800 resize-none"
              />
            </div>

            <div className="hidden" aria-hidden="true">
              <label htmlFor="company">Empresa</label>
              <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={status !== 'idle'}
              className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === 'idle' && (
                <>
                  <Send className="w-4 h-4" />
                  Enviar mensaje
                </>
              )}
              {status === 'sending' && (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Enviando...
                </>
              )}
              {status === 'sent' && (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  ¡Mensaje enviado!
                </>
              )}
              {status === 'error' && (
                <>
                  <AlertCircle className="w-4 h-4" />
                  Reintentar envío
                </>
              )}
            </button>

            {status === 'error' && (
              <p role="alert" className="text-sm text-red-400 text-center">
                {errorMessage}
              </p>
            )}
            <p className="text-xs text-neutral-600 text-center font-mono">
              // Responderé a tu correo lo antes posible
            </p>
          </form>
        </motion.div>
      </div>
    </Section>
  );
}
