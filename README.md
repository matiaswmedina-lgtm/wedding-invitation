# 💍 Matías & Yamila - Invitación de Casamiento Digital

Una experiencia inmersiva de casamiento digital, cinematográfica y emocionalmente impactante.

## 🎬 Descripción

Esta es una invitación de casamiento interactiva diseñada como una experiencia premium, tipo presentación cinematográfica. Combina:

- ✨ **Estética cinematográfica** con elegancia moderna
- 🎨 **Paleta sofisticada**: blanco, borravino suave, verde apagado y tonos cálidos
- 💫 **Animaciones sutiles** que generan impacto emocional
- 📱 **Totalmente responsivo** (Mobile, Tablet, Desktop)
- 🎯 **Interactivo** con contador regresivo y formulario de confirmación
- ⛪ **Identidad cristiana** sutil y elegante

## 🏗️ Estructura

### Secciones:

1. **PANTALLA DE ENTRADA** - Impacto visual total
   - Bokeh animados
   - Cita bíblica: "De Él, por Él y para Él"
   - Botón elegante para ingresar

2. **SECCIÓN PRINCIPAL** - Presentación de lujo
   - Nombres protagonistas (Matías & Yamila)
   - Tarjetas informativas (fecha, horarios, ubicación)
   - Contador regresivo en tiempo real
   - Cita bíblica: Colosenses 3:14
   - Botones de acción (Google Maps, confirmación)

3. **HISTORIA** - Storytelling emocional
   - "Nos conocimos"
   - "Nos enamoramos"
   - "La propuesta"
   - Con imágenes y transiciones cinematográficas

4. **PROGRAMA DEL DÍA** - Timeline elegante
   - 6 momentos clave del día
   - Iconos minimalistas
   - Animación progresiva

5. **GALERÍA** - Collage editorial
   - 6 momentos especiales
   - Marcos tipo polaroid premium
   - Efectos de zoom y rotación

6. **CONFIRMACIÓN** - Formulario premium
   - Campos: nombre, email, teléfono, acompañantes, restricciones
   - Validación integrada
   - Envío automático

7. **CIERRE** - Despedida emocional
   - Bokeh intensos
   - Mensaje de gratitud
   - Cruz cristiana elegante

## 📋 Detalles del Evento

- **Fecha**: 29 de Septiembre de 2026
- **Ceremonia Civil**: 19:30 hs
- **Ceremonia Religiosa**: Luego del civil (~20:30 hs)
- **Ubicación**: Villa Pehuenia, Iglesia Cristiana de la Villa
- **Celebración**: CCRE - Villa Pehuenia
- **Dress Code**: Formal Elegante

## 🎨 Paleta de Colores

```
- Blanco puro: #f5f5f5
- Borravino profundo: #3d1f2f
- Borravino suave: #6b3a52
- Verde hoja apagado: #5a7a6b
- Dorado cálido: #d4a574
- Dorado claro: #e8d4c0
```

## 🚀 Cómo Usar

### Opción 1: Localmente

```bash
# Clona el repositorio
git clone https://github.com/matiaswmedina-lgtm/wedding-invitation.git

# Abre index.html en tu navegador
open index.html
```

### Opción 2: GitHub Pages

El sitio está automaticamente deployado en:
```
https://matiaswmedina-lgtm.github.io/wedding-invitation
```

## ⚙️ Personalización

### Cambiar email de confirmación

En `script.js`, línea 94:
```javascript
const response = await fetch('https://formsubmit.co/ajax/tu-email@gmail.com', {
```

### Cambiar fecha del contador

En `script.js`, línea 7:
```javascript
const targetDate = new Date('2026-09-29T19:30:00').getTime();
```

### Cambiar imágenes de la galería

En `index.html`, reemplaza las URLs de Imgur:
```html
<img src="https://i.imgur.com/nuevaURL.jpeg" alt="Momento">
```

## 📱 Características Técnicas

✅ **HTML5 Semántico** - Estructura clara y accesible
✅ **CSS3 Moderno** - Grid, Flexbox, animaciones suaves
✅ **JavaScript Vanilla** - Sin dependencias externas
✅ **Responsive Design** - Mobile-first approach
✅ **Animaciones CSS** - Parallax, fade, zoom
✅ **Intersection Observer** - Para animaciones al scroll
✅ **FormSubmit.co** - Para envío de confirmaciones sin backend
✅ **Accesible** - WCAG compliant
✅ **SEO Optimizado** - Meta tags, estructura semántica
✅ **Performance** - Lazy loading listo

## 📦 Archivos

```
wedding-invitation/
├── index.html          # Estructura HTML
├── styles.css          # Estilos CSS
├── script.js           # Funcionalidad JavaScript
└── README.md          # Este archivo
```

## 🎯 Objetivos Logrados

✓ Experiencia premium tipo web de lujo
✓ Presentación cinematográfica
✓ Emocional e impactante
✓ Paleta sofisticada implementada
✓ Animaciones sutiles y elegantes
✓ Identidad cristiana sutil
✓ Información clara y bien organizada
✓ Formulario funcional para confirmaciones
✓ Completamente responsivo
✓ Sin dependencias externas

## 📞 Contacto

**Novios**: Matías & Yamila
**Ubicación**: Villa Pehuenia
**Email**: matiaswmedina.dev@gmail.com

---

💍 *Creada con amor para un día especial* ✨

**Última actualización**: Abril 2026
**Versión**: 1.0