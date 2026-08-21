---
name: Pragmatic Tropical Luxury
colors:
  surface: '#f5fbf4'
  surface-dim: '#d6dcd5'
  surface-bright: '#f5fbf4'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff5ee'
  surface-container: '#e9efe9'
  surface-container-high: '#e4eae3'
  surface-container-highest: '#dee4dd'
  on-surface: '#171d19'
  on-surface-variant: '#404944'
  inverse-surface: '#2c322d'
  inverse-on-surface: '#ecf2eb'
  outline: '#707974'
  outline-variant: '#c0c9c2'
  surface-tint: '#326853'
  primary: '#003223'
  on-primary: '#ffffff'
  primary-container: '#0e4a37'
  on-primary-container: '#81b9a0'
  inverse-primary: '#9ad3b9'
  secondary: '#805524'
  on-secondary: '#ffffff'
  secondary-container: '#fec489'
  on-secondary-container: '#794f1f'
  tertiary: '#4a1d19'
  on-tertiary: '#ffffff'
  tertiary-container: '#65322d'
  on-tertiary-container: '#e29b93'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#b5efd4'
  primary-fixed-dim: '#9ad3b9'
  on-primary-fixed: '#002116'
  on-primary-fixed-variant: '#16503d'
  secondary-fixed: '#ffdcbd'
  secondary-fixed-dim: '#f5bb81'
  on-secondary-fixed: '#2c1600'
  on-secondary-fixed-variant: '#653e0f'
  tertiary-fixed: '#ffdad6'
  tertiary-fixed-dim: '#feb4ac'
  on-tertiary-fixed: '#360e0b'
  on-tertiary-fixed-variant: '#6c3833'
  background: '#f5fbf4'
  on-background: '#171d19'
  surface-variant: '#dee4dd'
  off-white: '#F7F8F6'
  border-subtle: '#E2E8F0'
  text-muted: '#4A5568'
typography:
  headline-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.15'
  headline-xl-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.05em
  micro-trust:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: '1.4'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1200px
  gutter: 24px
  margin-mobile: 16px
  stack-sm: 16px
  stack-md: 32px
  stack-lg: 64px
---

# DESIGN.md — Web de Marca Personal & Consultoría: Indonesia / Bali
## 1. Visión General del Proyecto & Personalidad de Marca
* **Objetivo:** Web de marca personal de alta conversión para venta de consultorías de pago sobre traslado, visados, costes reales e inversión en Indonesia.
* **Propuesta de Valor Única (UVP):** Experiencia real de campo. Residente en Bali y gestor activo de un hotel local. Información 100% verídica, operativa y libre de mitos de "lifestyle influencer".
* **Arquetipo de Marca:** El Guía Experto + El Facilitador Cercano.
* **Tono de Voz:** Directo, transparente, profesional, cercano, pragmático.
---
## 2. Sistema de Diseño Visual (Design Tokens)
### Palette de Colores (Inspirada en el Lujo Tropical Pragmático)
* **Primary / Accent (Verde Exótico Bali):** `#0E4A37` (Para CTAs principales, badges y elementos de énfasis).
* **Secondary / Contrast (Tierra Cobre/Ocre):** `#C28E58` (Para detalles de autoridad, hovers y elementos secundarios).
* **Neutral Dark (Texto Principal):** `#1A201C` (Gris oscuro orgánico, evitando el negro puro para mejorar la legibilidad).
* **Neutral Light (Fondos Secundarios):** `#F7F8F6` (Blanco roto cálido para alternar secciones).
* **Base Background (Fondo Principal):** `#FFFFFF`.
### Tipografía
* **Headings (Titulares):** *Plus Jakarta Sans* o *Outfit* (Font-weight: 700 / Bold). Transmite modernidad, autoridad y frescura técnica.
* **Body (Cuerpo de Texto):** *Inter* (Font-weight: 400 / Regular, 500 / Medium). Diseñada para máxima legibilidad visual en dispositivos móviles.
### UI Specs & Layout Rules
* **Grid:** 12 columnas en Desktop (Max-width: 1200px), 1 columna en Mobile.
* **Bordes & Radios:** `border-radius: 12px` para tarjetas, `border-radius: 999px` (Pill-shape) para badges y botones.
* **Sombras (Elevation):** Soft-shadows muy sutiles (`box-shadow: 0 10px 30px rgba(0,0,0,0.05)`) para mantener un look limpio y moderno estilo SaaS/Gutenberg.
---
## 3. Estructura & Wireframe de la Hero Section (Home)
### A. Layout General
Estructura en 2 columnas (50% / 50%) con alineación vertical centrada en Desktop, apilado en 1 columna en Mobile (Texto arriba, Imagen abajo).
### B. Columna Izquierda — Componentes & Copys Exactos
1. **Badge Superior (Pre-encabezado):**
   * *Tag HTML:* `<p>` con clase `.badge` (Nunca `<h1>`).
   * *Estilo:* Texto en mayúsculas, tamaño 12px, font-weight 600, fondo `#0E4A37` al 10% de opacidad, texto en `#0E4A37`, padding `6px 14px`, `border-radius: 999px`.
   * *Texto:* `🌴 CONSULTORÍA EXPERTA EN INDONESIA`
2. **Título Principal (H1):**
   * *Tag HTML:* `<h1>` (Único en la página).
   * *Estilo:* Font-size 48px (Desktop) / 32px (Mobile), Line-height 1.15, Font-weight 700, Color `#1A201C`.
   * *Texto:* `Tu paso a paso para vivir y emprender en Indonesia sin sorpresas.`
3. **Subtítulo (Párrafo):**
   * *Tag HTML:* `<p>`.
   * *Estilo:* Font-size 18px, Line-height 1.6, Color `#4A5568`, Margin-top 16px, Margin-bottom 32px.
   * *Texto:* `Asesoramiento directo y 100% legal de alguien que vive en Bali y gestiona un hotel. Evita errores costosos en visados, zonas donde vivir y costes reales.`
4. **Grupo de Botones (CTA Cluster):**
   * *Botón Principal:* 
     * *Texto:* `Reservar Consultoría`
     * *Estilo:* Fondo `#0E4A37`, texto `#FFFFFF`, font-weight 600, padding `14px 28px`, `border-radius: 8px`, efecto hover con elevación suave.
   * *Botón Secundario:*
     * *Texto:* `Ver Planes y Tarifas ↓`
     * *Estilo:* Fondo transparente, texto `#1A201C`, borde `1px solid #E2E8F0`, padding `14px 24px`, `border-radius: 8px`.
5. **Prueba Social Rápida (Micro-Trust Bar):**
   * *Estilo:* Situado debajo de los botones. Iconos de checklist en verde `#0E4A37` + texto de 13px.
   * *Puntos:* `✓ Experiencia directa sobre el terreno` | `✓ Cero teorías, 100% operativo`
### C. Columna Derecha — Composición Visual & Prueba de Autoridad
1. **Imagen Principal:**
   * Foto profesional en encuadre vertical (3:4 ratio), bordes redondeados (`16px`), mostrando al consultor en un entorno auténtico en Bali (hotel/workspace natural).
2. **Tarjeta Flotante Sobrepuesta (Floating Glassmorphism Card):**
   * *Posición:* Esquina inferior izquierda sobrepuesta a la imagen.
   * *Estilo:* Fondo blanco con ligera transparencia (`backdrop-filter: blur(8px)`), sombra suave, borde de 1px blanco semi-transparente, padding `16px`.
   * *Contenido:* 
     * Icono de verificación o estrella en color cobre `#C28E58`.
     * Texto Superior (Bold): `Gestor Hotelero en Bali`
     * Texto Inferior (Small): `Información legal y operativa verificada`
---
## 4. Instrucciones Directas para el Generador (Prompt de Renderizado)
"Genera una interfaz limpia, moderna y de altísima conversión orientada a marca personal. Aplica los tokens del archivo DESIGN.md. Asegúrate de mantener una jerarquía visual perfecta: la vista debe dirigirse al H1 y de inmediato al botón principal verde (#0E4A37). El aspecto debe sentirse fresco, costero pero altamente profesional, evitando clichés excesivamente turísticos y priorizando la sensación de orden, legalidad y autoridad."