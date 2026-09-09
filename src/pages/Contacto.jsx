import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Send, CheckCircle2, MessageCircle, Mail, MapPin, AlertCircle } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import SEO from '../components/seo/SEO';
import styles from './Contacto.module.css';

const contactoSchema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  'name': 'Contacto — Desde Bali',
  'description': 'Contacta directamente para solicitar consultoría personalizada, dudas sobre visados o proyectos de inversión en Bali.',
  'url': 'https://desdebali.com/contacto',
  'mainEntity': {
    '@type': 'ProfessionalService',
    'name': 'Desde Bali',
    'telephone': '+6282235392829',
    'email': 'info@desdebali.com',
    'areaServed': 'Bali, Indonesia'
  }
};

export default function Contacto() {
  const [searchParams] = useSearchParams();
  const planParam = searchParams.get('plan') || 'general';

  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    plan: planParam,
    mensaje: ''
  });

  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (searchParams.get('plan')) {
      setFormData(prev => ({ ...prev, plan: searchParams.get('plan') }));
    }
  }, [searchParams]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.nombre.trim() || !formData.email.trim() || !formData.mensaje.trim()) {
      setStatus('error');
      setErrorMessage('Por favor completa todos los campos requeridos (*).');
      return;
    }

    setStatus('submitting');

    // Simulate reliable submission (or can connect to Web3Forms / endpoint)
    setTimeout(() => {
      setStatus('success');
    }, 800);
  };

  return (
    <div className={styles.pageWrapper}>
      <SEO
        title="Contacto & Consultas Directas"
        description="Ponte en contacto para resolver tus dudas sobre visados, alquileres o inversión hotelera en Bali con asesoría experta y transparente."
        pathname="/contacto"
        schema={contactoSchema}
      />
      <section className={styles.headerSection}>
        <div className={`container ${styles.headerContainer}`}>
          <h1 className={styles.title}>Hablemos de tu proyecto en Bali</h1>
          <p className={styles.subtitle}>
            Rellena el formulario con tus dudas o escríbeme directamente por WhatsApp para una respuesta más rápida.
          </p>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={`container ${styles.contentGrid}`}>
          {/* Left Column: Form */}
          <div className={styles.formCol}>
            <Card padding="lg" className={styles.formCard}>
              {status === 'success' ? (
                <div className={styles.successState}>
                  <CheckCircle2 size={56} className={styles.successIcon} />
                  <h2>¡Mensaje enviado con éxito!</h2>
                  <p>
                    Gracias <strong>{formData.nombre}</strong>. He recibido tu consulta y te responderé a <strong>{formData.email}</strong> en un plazo máximo de 24 horas laborables.
                  </p>
                  <Button 
                    variant="primary" 
                    size="md" 
                    onClick={() => {
                      setStatus('idle');
                      setFormData({ nombre: '', email: '', telefono: '', plan: 'general', mensaje: '' });
                    }}
                  >
                    Enviar otra consulta
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className={styles.form}>
                  <h2 className={styles.formTitle}>Formulario de Consulta</h2>

                  {status === 'error' && (
                    <div className={styles.errorBanner}>
                      <AlertCircle size={18} />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className={styles.formGroup}>
                    <label htmlFor="nombre" className={styles.label}>
                      Nombre completo *
                    </label>
                    <input
                      type="text"
                      id="nombre"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      placeholder="Ej: Marcos López"
                      required
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.row}>
                    <div className={styles.formGroup}>
                      <label htmlFor="email" className={styles.label}>
                        Correo electrónico *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="tu@email.com"
                        required
                        className={styles.input}
                      />
                    </div>

                    <div className={styles.formGroup}>
                      <label htmlFor="telefono" className={styles.label}>
                        WhatsApp / Teléfono
                      </label>
                      <input
                        type="tel"
                        id="telefono"
                        name="telefono"
                        value={formData.telefono}
                        onChange={handleChange}
                        placeholder="+34 600 000 000"
                        className={styles.input}
                      />
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="plan" className={styles.label}>
                      Motivo o Plan de Interés
                    </label>
                    <select
                      id="plan"
                      name="plan"
                      value={formData.plan}
                      onChange={handleChange}
                      className={styles.select}
                    >
                      <option value="general">Consulta General</option>
                      <option value="exploracion">Sesión Exploración 1:1 (€95)</option>
                      <option value="relocacion">Plan Relocación Total (€450)</option>
                      <option value="inversion">Inversión / Creación PT PMA</option>
                      <option value="hotel">Gestión & Operativa Hotelera</option>
                    </select>
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="mensaje" className={styles.label}>
                      Cuéntame sobre tu situación o proyecto *
                    </label>
                    <textarea
                      id="mensaje"
                      name="mensaje"
                      rows="4"
                      value={formData.mensaje}
                      onChange={handleChange}
                      placeholder="Indica tus plazos previstos, si vienes solo/familia, dudas principales de visado o negocio..."
                      required
                      className={styles.textarea}
                    ></textarea>
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    fullWidth
                    disabled={status === 'submitting'}
                    icon={<Send size={18} />}
                  >
                    {status === 'submitting' ? 'Enviando consulta...' : 'Enviar Consulta'}
                  </Button>
                </form>
              )}
            </Card>
          </div>

          {/* Right Column: Direct Info */}
          <div className={styles.infoCol}>
            <Card padding="lg" className={styles.infoCard}>
              <h3 className={styles.infoTitle}>Canales Directos</h3>
              <p className={styles.infoText}>
                Si prefieres una respuesta inmediata o coordinar una videollamada urgente, puedes escribir directamente:
              </p>

              <div className={styles.directList}>
                <a 
                  href="https://wa.me/6282235392829?text=Hola%20quiero%20hacer%20una%20consulta%20directa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.directItem}
                >
                  <div className={styles.waIconBox}>
                    <MessageCircle size={22} />
                  </div>
                  <div>
                    <span className={styles.directLabel}>WhatsApp Oficial</span>
                    <span className={styles.directValue}>+62 812 3456 7890</span>
                  </div>
                </a>

                <a href="mailto:info@desdebali.com" className={styles.directItem}>
                  <div className={styles.mailIconBox}>
                    <Mail size={22} />
                  </div>
                  <div>
                    <span className={styles.directLabel}>Correo Electrónico</span>
                    <span className={styles.directValue}>info@desdebali.com</span>
                  </div>
                </a>

                <div className={styles.directItemStatic}>
                  <div className={styles.locIconBox}>
                    <MapPin size={22} />
                  </div>
                  <div>
                    <span className={styles.directLabel}>Ubicación Operativa</span>
                    <span className={styles.directValue}>Bali, Indonesia (Zona horaria WITA, UTC+8)</span>
                  </div>
                </div>
              </div>

              <div className={styles.scheduleNotice}>
                <strong>Horario de atención:</strong> Lunes a Viernes de 09:00 a 18:00 (Hora Bali / UTC+8).
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
