
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import { AnimatePresence, motion } from 'framer-motion';
import { createPortal } from 'react-dom';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';
type ContactDraft = { email: string; message: string };

const HOLD_TO_SEND_MS = 2200;
const SEND_COOLDOWN_MS = 30_000;

const Footer = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<FormStatus>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [pendingContact, setPendingContact] = useState<ContactDraft | null>(null);
  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);
  const [isHolding, setIsHolding] = useState(false);
  const holdTimeoutRef = useRef<number | null>(null);
  const isSendingRef = useRef(false);
  const lastSendAttemptAtRef = useRef(0);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const submitButtonRef = useRef<HTMLButtonElement>(null);
  const wasConfirmationOpenRef = useRef(false);

  const SERVICE_ID = 'service_fyet4fn';
  const TEMPLATE_ID = 'template_t5cugpk';
  const PUBLIC_KEY = 'KJOJX0E69n9Cxz8P5';

  const sanitizeInput = (text: string): string => {
    return Array.from(text)
      .filter((character) => {
        const code = character.charCodeAt(0);
        const isControl = code <= 0x0008
          || (code >= 0x000b && code <= 0x000c)
          || (code >= 0x000e && code <= 0x001f)
          || (code >= 0x007f && code <= 0x009f);
        const isInvisible = code === 0x200b
          || code === 0x200e
          || code === 0x200f
          || (code >= 0x202a && code <= 0x202e)
          || (code >= 0x2060 && code <= 0x206f);
        return !isControl && !isInvisible;
      })
      .join('')
      .trim();
  };

  const requestConfirmation = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (status === 'loading' || isSendingRef.current) return;

    const hasAttachments = Array.from(
      e.currentTarget.querySelectorAll<HTMLInputElement>('input[type="file"]')
    ).some((input) => Array.from(input.files ?? []).some((file) => file.size > 0));

    if (hasAttachments) {
      setStatus('error');
      setStatusMessage('Este formulario solo acepta texto; elimina cualquier archivo adjunto.');
      return;
    }

    const cleanEmail = sanitizeInput(email);
    const cleanMessage = sanitizeInput(message);

    if (honeypot.trim()) {
      setStatus('error');
      setStatusMessage('No pudimos validar el mensaje. Revisa los datos e inténtalo de nuevo.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      cleanEmail.length > 254
      || !emailRegex.test(cleanEmail)
      || cleanMessage.length < 5
      || cleanMessage.length > 3000
    ) {
      setStatus('error');
      setStatusMessage('Revisa el correo y el mensaje; el mensaje debe tener entre 5 y 3000 caracteres.');
      return;
    }

    const activeContentPattern = /<\s*\/?\s*[a-z][^>]*>|(?:javascript|vbscript|data)\s*:/i;
    if (activeContentPattern.test(cleanMessage)) {
      setStatus('error');
      setStatusMessage('El mensaje contiene etiquetas o enlaces activos no permitidos. Envía solo texto.');
      return;
    }

    const linkCount = (cleanMessage.match(/\bhttps?:\/\//gi) ?? []).length;
    if (linkCount > 2) {
      setStatus('error');
      setStatusMessage('Por seguridad, el mensaje puede incluir como máximo dos enlaces.');
      return;
    }

    const cooldownRemaining = SEND_COOLDOWN_MS - (Date.now() - lastSendAttemptAtRef.current);
    if (cooldownRemaining > 0) {
      setStatus('error');
      setStatusMessage(`Espera ${Math.ceil(cooldownRemaining / 1000)} segundos antes de enviar otro mensaje.`);
      return;
    }

    setEmail(cleanEmail);
    setMessage(cleanMessage);
    setPendingContact({ email: cleanEmail, message: cleanMessage });
    setStatus('idle');
    setStatusMessage('');
    setIsConfirmationOpen(true);
  };

  const sendEmail = async () => {
    if (!pendingContact || isSendingRef.current) return;
    isSendingRef.current = true;
    lastSendAttemptAtRef.current = Date.now();
    setStatus('loading');
    setStatusMessage('');

    try {
      const response = await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          user_email: pendingContact.email,
          user_message: pendingContact.message,
        },
        PUBLIC_KEY
      );

      if (response.status === 200) {
        setStatus('success');
        setStatusMessage('');
        setEmail('');
        setMessage('');
        setPendingContact(null);
        setIsConfirmationOpen(false);
        window.setTimeout(() => {
          setStatus('idle');
        }, 6000);
      } else {
        throw new Error(`EmailJS respondió con estado ${response.status}`);
      }
    } catch (error: unknown) {
      console.error(
        'No se pudo enviar el formulario de contacto.',
        error instanceof Error ? error.message : 'Error desconocido'
      );
      setStatus('error');
      setStatusMessage('No se pudo enviar el mensaje. Inténtalo de nuevo en unos momentos.');
      window.setTimeout(() => {
        setStatus('idle');
      }, 6000);
    } finally {
      isSendingRef.current = false;
      setIsHolding(false);
    }
  };

  const startHoldToSend = () => {
    if (status === 'loading' || holdTimeoutRef.current !== null) return;
    setIsHolding(true);
    holdTimeoutRef.current = window.setTimeout(() => {
      holdTimeoutRef.current = null;
      void sendEmail();
    }, HOLD_TO_SEND_MS);
  };

  const cancelHoldToSend = () => {
    if (holdTimeoutRef.current !== null) {
      window.clearTimeout(holdTimeoutRef.current);
      holdTimeoutRef.current = null;
    }
    setIsHolding(false);
  };

  const closeConfirmation = () => {
    if (status === 'loading') return;
    cancelHoldToSend();
    setIsConfirmationOpen(false);
    setPendingContact(null);
  };

  const handleConfirmationKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeConfirmation();
      return;
    }

    if (event.key !== 'Tab') return;
    const focusableElements = event.currentTarget.querySelectorAll<HTMLButtonElement>(
      'button:not(:disabled)'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement?.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement?.focus();
    }
  };

  useEffect(() => {
    if (isConfirmationOpen) {
      wasConfirmationOpenRef.current = true;
      closeButtonRef.current?.focus();
    } else if (wasConfirmationOpenRef.current) {
      wasConfirmationOpenRef.current = false;
      submitButtonRef.current?.focus();
    }
  }, [isConfirmationOpen]);

  useEffect(() => () => {
    if (holdTimeoutRef.current !== null) window.clearTimeout(holdTimeoutRef.current);
  }, []);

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
                onSubmit={requestConfirmation}
                className="p-6 font-mono text-sm md:text-base flex flex-col gap-5"
              >

                {/* Prompt inicial */}
                <div className="text-zinc-500 mb-2">
                  <span className="text-emerald-400">➜</span>{' '}
                  <span className="text-cyan-400">~</span> init contact_form --secure
                  <br />
                  <span className="text-xs text-zinc-600">
                    [FILTROS ACTIVOS] Solo texto · Adjuntos bloqueados (0 archivos).
                  </span>
                </div>

                <div
                  aria-hidden="true"
                  className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
                >
                  <label htmlFor="contact-website">No rellenar</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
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
                      disabled={status === 'loading' || isConfirmationOpen}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setStatus('idle');
                        setStatusMessage('');
                      }}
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
                      disabled={status === 'loading' || isConfirmationOpen}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        setStatus('idle');
                        setStatusMessage('');
                      }}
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
                    {status === 'idle' && 'Listo para revisar.'}

                    {status === 'loading' && (
                      <span className="text-yellow-400 animate-pulse">
                        Enviando...
                      </span>
                    )}

                    {status === 'success' && (
                      <span className="text-emerald-400">
                        ✔ Mensaje enviado.
                      </span>
                    )}

                    {status === 'error' && (
                      <span className="text-red-400">
                        ✖ {statusMessage || 'No se pudo enviar. Revisa los datos e inténtalo de nuevo.'}
                      </span>
                    )}
                  </div>

                  <button
                    ref={submitButtonRef}
                    type="submit"
                    disabled={status === 'loading' || isConfirmationOpen}
                    className="w-full md:w-auto group relative inline-flex items-center justify-center bg-primary text-background px-8 py-3 rounded-md text-sm font-bold transition-all duration-300 hover:shadow-[0_0_20px_rgba(134,219,234,0.4)] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status === 'loading' ? 'Enviando...' : 'Revisar y enviar'}

                    <span className="ml-2 group-hover:translate-x-1 transition-transform">
                      ↵
                    </span>
                  </button>

                </div>
              </form>
            </div>

            {createPortal(
              <AnimatePresence>
                {isConfirmationOpen && pendingContact && (
                  <motion.div
                    className="fixed inset-0 z-[120] flex items-center justify-center p-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                  <button
                    type="button"
                    tabIndex={-1}
                    aria-hidden="true"
                    aria-label="Cerrar confirmación"
                    onClick={closeConfirmation}
                    disabled={status === 'loading'}
                    className="absolute inset-0 cursor-default bg-black/75 backdrop-blur-sm disabled:cursor-wait"
                  />

                  <motion.div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="contact-confirm-title"
                    aria-describedby="contact-confirm-instructions"
                    tabIndex={-1}
                    onKeyDown={handleConfirmationKeyDown}
                    className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-cyan-200/20 bg-[#081317] p-6 text-left text-white shadow-[0_0_80px_rgba(34,211,238,0.18)] sm:p-8"
                    initial={{ opacity: 0, y: 28, scale: 0.94, rotateX: 8 }}
                    animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                    exit={{ opacity: 0, y: 18, scale: 0.96 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                  >
                    <div className="mb-6 flex items-start justify-between gap-4">
                      <div>
                        <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.24em] text-cyan-300">
                          Confirmación de envío
                        </p>
                        <h3 id="contact-confirm-title" className="text-2xl font-black tracking-tight sm:text-3xl">
                          ¿Enviamos este mensaje?
                        </h3>
                      </div>
                      <button
                        ref={closeButtonRef}
                        type="button"
                        onClick={closeConfirmation}
                        disabled={status === 'loading'}
                        aria-label="Cerrar confirmación"
                        className="rounded-full border border-white/10 px-3 py-1 text-xl leading-none text-zinc-400 transition-colors hover:text-white disabled:opacity-40"
                      >
                        ×
                      </button>
                    </div>

                    <div className="mb-6 space-y-3 rounded-xl border border-white/10 bg-black/35 p-4">
                      <p className="break-all font-mono text-xs text-cyan-200">{pendingContact.email}</p>
                      <p className="max-h-32 overflow-y-auto whitespace-pre-wrap break-words text-sm leading-relaxed text-zinc-300">
                        {pendingContact.message}
                      </p>
                    </div>

                    <p id="contact-confirm-instructions" className="mb-4 text-sm leading-relaxed text-zinc-400">
                      Mantén pulsado el botón durante 2 segundos. Si lo sueltas antes, el envío se cancela.
                    </p>

                    {status === 'error' && statusMessage && (
                      <p role="alert" className="mb-4 text-sm text-red-300">{statusMessage}</p>
                    )}

                    <button
                      type="button"
                      disabled={status === 'loading'}
                      aria-pressed={isHolding}
                      aria-label={status === 'loading' ? 'Enviando mensaje' : 'Mantén pulsado para enviar el mensaje'}
                      onPointerDown={(event) => {
                        if (event.pointerType === 'mouse' && event.button !== 0) return;
                        event.preventDefault();
                        startHoldToSend();
                      }}
                      onPointerUp={cancelHoldToSend}
                      onPointerLeave={cancelHoldToSend}
                      onPointerCancel={cancelHoldToSend}
                      onKeyDown={(event) => {
                        if ((event.key === ' ' || event.key === 'Enter') && !event.repeat) {
                          event.preventDefault();
                          startHoldToSend();
                        }
                      }}
                      onKeyUp={(event) => {
                        if (event.key === ' ' || event.key === 'Enter') cancelHoldToSend();
                      }}
                      onBlur={cancelHoldToSend}
                      className="relative isolate flex min-h-14 w-full touch-none select-none items-center justify-center overflow-hidden rounded-xl border border-cyan-200/30 bg-white/5 px-5 py-4 font-bold text-white transition-colors hover:bg-white/10 disabled:cursor-wait disabled:opacity-70 motion-reduce:transition-none"
                    >
                      <motion.span
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 origin-left bg-gradient-to-r from-cyan-500 via-sky-400 to-emerald-300"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: isHolding ? 1 : 0 }}
                        transition={{ duration: isHolding ? HOLD_TO_SEND_MS / 1000 : 0.12, ease: 'linear' }}
                      />
                      <span className="relative z-10 flex items-center gap-2 drop-shadow-[0_1px_2px_rgba(0,0,0,0.7)]">
                        {status === 'loading' ? 'Enviando con seguridad…' : isHolding ? 'Sigue pulsando…' : 'Mantén pulsado para enviar'}
                        <span aria-hidden="true" className={isHolding ? 'animate-pulse' : ''}>✦</span>
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={closeConfirmation}
                      disabled={status === 'loading'}
                      className="mt-3 w-full rounded-xl px-5 py-3 text-sm font-semibold text-zinc-400 transition-colors hover:bg-white/5 hover:text-white disabled:opacity-40"
                    >
                      Cancelar y volver al mensaje
                    </button>
                  </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>,
              document.body
            )}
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
