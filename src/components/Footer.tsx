
import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import emailjs from '@emailjs/browser';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<FormStatus>('idle');

  // Configuración de EmailJS
  const SERVICE_ID = 'service_fyet4fn';
  const TEMPLATE_ID = 'template_t5cugpk';
  const PUBLIC_KEY = 'KJOJX0E69n9Cxz8P5';

  // Limpieza básica de caracteres de control
  const sanitizeInput = (text: string): string => {
    return text
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
      .trim();
  };

  // Envío del formulario
  const sendEmail = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (status === 'loading') return;

    const cleanEmail = sanitizeInput(email);
    const cleanMessage = sanitizeInput(message);

    if (!cleanEmail || !cleanMessage) {
      setStatus('error');
      return;
    }

    // Validación adicional del correo
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(cleanEmail)) {
      setStatus('error');
      return;
    }

    setStatus('loading');

    try {
      const response = await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          user_email: cleanEmail,
          user_message: cleanMessage,
        },
        PUBLIC_KEY
      );

      // EmailJS confirmó el envío
      if (response.status === 200) {
        console.log('Correo enviado correctamente:', response);

        setStatus('success');
        setEmail('');
        setMessage('');

        window.setTimeout(() => {
          setStatus('idle');
        }, 6000);
      } else {
        throw new Error(`EmailJS respondió con estado ${response.status}`);
      }

    } catch (error: unknown) {
      console.error('Error al enviar el correo:', error);

      if (error instanceof Error) {
        console.error('Detalles:', error.message);
      }

      // No simular éxito ni borrar los datos.
      // El visitante podrá intentarlo nuevamente.
      setStatus('error');

      window.setTimeout(() => {
        setStatus('idle');
      }, 6000);
    }
  };

  return (
    <footer
      id="contacto"
      className="relative bg-[#040f11] pt-24 pb-8 px-6 md:px-12 overflow-hidden border-t border-white/10"
    >

      {/* Resplandor de fondo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* CTA PRINCIPAL Y CONSOLA DE CONTACTO */}
        <div className="relative flex flex-col items-center justify-center text-center pt-16 pb-20 md:pt-24 md:pb-32 overflow-hidden border-b border-white/10">

          {/* Texto ANVID gigante */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[20%] pointer-events-none select-none z-0 w-full flex justify-center">
            <h1
              className="text-[28vw] md:text-[22vw] font-black leading-none tracking-tighter uppercase text-white opacity-[0.05] whitespace-nowrap"
              style={{
                filter: 'blur(6px)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 10%, transparent 80%)',
                maskImage: 'linear-gradient(to bottom, black 10%, transparent 80%)'
              }}
            >
              ANVID
            </h1>
          </div>

          {/* Contenido principal */}
          <div className="relative z-10 flex flex-col items-center w-full px-4">

            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-8 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Disponible para nuevos proyectos
            </div>

            <h2 className="text-4xl md:text-7xl font-black tracking-tighter mb-10 text-transparent bg-clip-text bg-gradient-to-r from-white via-primary to-accent">
              ¿Creamos algo <br /> juntos?
            </h2>

            {/* CONSOLA DE CONTACTO */}
            <div className="w-full max-w-2xl relative rounded-xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(134,219,234,0.1)] bg-[#0a0f14] text-left">

              {/* Barra superior Mac */}
              <div className="h-10 bg-[#121217] flex items-center px-4 gap-2 border-b border-white/5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />

                <div className="ml-4 flex-1 flex justify-center">
                  <span className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase">
                    anvid@root: ~/contact
                  </span>
                </div>
              </div>

              {/* Formulario */}
              <form
                onSubmit={sendEmail}
                className="p-6 font-mono text-sm md:text-base flex flex-col gap-5"
              >

                {/* Prompt inicial */}
                <div className="text-zinc-500 mb-2">
                  <span className="text-emerald-400">➜</span>{' '}
                  <span className="text-cyan-400">~</span> init contact_form --secure
                  <br />
                  <span className="text-xs text-zinc-600">
                    [SECURE MODE ENABLED] Sanitizing inputs...
                  </span>
                </div>

                {/* Correo */}
                <div className="flex flex-col gap-2">
                  <label className="text-primary flex items-center gap-2">
                    <span className="text-zinc-500">1.</span>
                    Ingresa tu correo:
                  </label>

                  <div className="flex items-center bg-black/50 border border-white/10 rounded-md px-3 py-2 focus-within:border-primary/50 transition-colors">
                    <span className="text-emerald-400 mr-2">$</span>

                    <input
                      type="email"
                      required
                      maxLength={254}
                      autoComplete="email"
                      value={email}
                      disabled={status === 'loading'}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="tu@correo.com"
                      className="bg-transparent border-none outline-none text-white w-full placeholder-zinc-600 disabled:opacity-50"
                    />
                  </div>
                </div>

                {/* Mensaje */}
                <div className="flex flex-col gap-2">
                  <label className="text-primary flex items-center gap-2">
                    <span className="text-zinc-500">2.</span>
                    Escribe tu mensaje:
                  </label>

                  <div className="flex items-start bg-black/50 border border-white/10 rounded-md px-3 py-2 focus-within:border-primary/50 transition-colors">
                    <span className="text-emerald-400 mr-2 mt-1">&gt;</span>

                    <textarea
                      required
                      minLength={5}
                      maxLength={3000}
                      rows={3}
                      value={message}
                      disabled={status === 'loading'}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Hola ANVID, quiero construir..."
                      className="bg-transparent border-none outline-none text-white w-full resize-none placeholder-zinc-600 disabled:opacity-50"
                    />
                  </div>

                  <span className="text-[10px] text-zinc-600 text-right">
                    {message.length}/3000 caracteres
                  </span>
                </div>

                {/* Botón y estado */}
                <div className="flex flex-col md:flex-row items-center justify-between mt-2 pt-4 border-t border-white/5 gap-4">

                  <div
                    role="status"
                    aria-live="polite"
                    className="text-xs text-zinc-500 w-full md:w-auto text-center md:text-left"
                  >
                    {status === 'idle' && 'Ready to send...'}

                    {status === 'loading' && (
                      <span className="text-yellow-400 animate-pulse">
                        Transmitting data...
                      </span>
                    )}

                    {status === 'success' && (
                      <span className="text-emerald-400">
                        ✔ Message sent successfully.
                      </span>
                    )}

                    {status === 'error' && (
                      <span className="text-red-400">
                        ✖ Error. Check your data or try again.
                      </span>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full md:w-auto group relative inline-flex items-center justify-center bg-primary text-background px-8 py-3 rounded-md text-sm font-bold transition-all duration-300 hover:shadow-[0_0_20px_rgba(134,219,234,0.4)] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status === 'loading' ? 'Sending...' : 'Execute Send'}

                    <span className="ml-2 group-hover:translate-x-1 transition-transform">
                      ↵
                    </span>
                  </button>

                </div>
              </form>
            </div>
          </div>
        </div>

        {/* GRID DE ENLACES */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 pt-12 mb-16 relative z-20 text-center md:text-left">

          {/* Columna 1: Marca */}
          <div className="col-span-1 md:col-span-1 flex flex-col items-center md:items-start">
            <span className="text-2xl font-black tracking-tighter uppercase mb-4 text-white">
              ANVID®
            </span>

            <p className="text-sm text-zinc-400 leading-relaxed mb-6 max-w-xs">
              Diseño y desarrollo de interfaces digitales que destacan por su detalle, rendimiento y estética.
            </p>

            {/* Redes sociales */}
            <div className="flex gap-4">

              <a
                href="#"
                aria-label="Instagram"
                className="text-zinc-400 hover:text-primary hover:-translate-y-1 transition-all duration-300"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>

              <a
                href="#"
                aria-label="Twitter"
                className="text-zinc-400 hover:text-primary hover:-translate-y-1 transition-all duration-300"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
                </svg>
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="text-zinc-400 hover:text-primary hover:-translate-y-1 transition-all duration-300"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>

            </div>
          </div>

          {/* Columna 2: Navegación */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-4 md:mb-6">
              Navegación
            </h4>

            <ul className="flex flex-col gap-3 md:gap-4 text-sm text-zinc-400">
              <li><Link to="/" className="hover:text-white transition-all duration-300">Inicio</Link></li>
              <li><a href="#colecciones" className="hover:text-white transition-all duration-300">Colecciones</a></li>
              <li><a href="#nosotros" className="hover:text-white transition-all duration-300">Nosotros</a></li>
              <li><a href="#" className="hover:text-white transition-all duration-300">Blog</a></li>
            </ul>
          </div>

          {/* Columna 3: Servicios */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-4 md:mb-6">
              Servicios
            </h4>

            <ul className="flex flex-col gap-3 md:gap-4 text-sm text-zinc-400">
              <li><a href="#" className="hover:text-white transition-all duration-300">Diseño UI/UX</a></li>
              <li><a href="#" className="hover:text-white transition-all duration-300">Desarrollo Web</a></li>
              <li><a href="#" className="hover:text-white transition-all duration-300">Aplicaciones SaaS</a></li>
              <li><a href="#" className="hover:text-white transition-all duration-300">Branding</a></li>
            </ul>
          </div>

          {/* Columna 4: Contacto */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-4 md:mb-6">
              Contacto
            </h4>

            <ul className="flex flex-col gap-3 md:gap-4 text-sm text-zinc-400">
              <li>
                <a
                  href="mailto:angelid10293@gmail.com"
                  className="hover:text-white transition-colors"
                >
                  angelid10293@gmail.com
                </a>
              </li>

              <li>
                <a
                  href="tel:+527443738786"
                  className="hover:text-white transition-colors"
                >
                  +52 744 373 8786
                </a>
              </li>

              <li>
                <span className="text-zinc-400">Ciudad de México, MX</span>
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-2 text-xs text-zinc-400 font-mono bg-white/5 px-3 py-1.5 rounded-md border border-white/10">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              {new Date().toLocaleTimeString('es-MX', {
                hour: '2-digit',
                minute: '2-digit'
              })} Local
            </div>
          </div>
        </div>

        {/* FOOTER INFERIOR */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-white/10 text-xs text-zinc-500 text-center md:text-left">

          <p>
            © {new Date().getFullYear()} ANVID® Soluciones Digitales. Todos los derechos reservados.
          </p>

          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Términos</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
