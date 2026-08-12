# NeptunData — Landing Page Corporativa

Landing page corporativa para **NeptunData**, empresa de servicios tecnológicos (ERP, CRM, e‑commerce, sistemas de almacén, sistemas educativos, ventas y compras, apps móviles y páginas web).

Construida con **HTML + CSS + JavaScript puro** (sin frameworks ni build tools), siguiendo las especificaciones de identidad de marca y el prompt maestro del documento proporcionado.

---

## 📁 Estructura del proyecto

```
neptundata-web/
├── index.html          → Estructura completa de la página (11 secciones)
├── css/
│   └── style.css       → Estilos, paleta de marca, tipografía y responsive
├── js/
│   └── script.js       → Menú móvil, scroll reveal, navbar dinámico, formulario
├── assets/
│   └── img/
│       ├── logo.png          → Logotipo original proporcionado
│       └── logo-trimmed.png  → Logotipo recortado (usado en navbar/hero/footer)
└── README.md            → Este archivo
```

No hay dependencias externas de build. Los únicos recursos externos son las tipografías de Google Fonts (Space Grotesk + Inter), cargadas por CDN en el `<head>`.

---

## ▶️ Cómo ejecutarlo

No necesitas instalar nada (Node, npm, etc.). Es un sitio 100% estático.

### Opción 1 — Abrir directamente
Haz doble clic en `index.html` y se abrirá en tu navegador. Funciona, pero algunos navegadores restringen ciertas rutas relativas en `file://`, así que se recomienda la Opción 2.

### Opción 2 — Servidor local con Python (recomendado)
```bash
cd neptundata-web
python3 -m http.server 8000
```
Luego abre **http://localhost:8000** en tu navegador.

### Opción 3 — Servidor local con Node
```bash
cd neptundata-web
npx serve .
```

### Opción 4 — VS Code
Instala la extensión **Live Server** y haz clic derecho sobre `index.html` → "Open with Live Server".

---

## 🎨 Identidad visual aplicada

| Color | Hex | Uso |
|---|---|---|
| Azul profundo | `#123B70` | Fondos oscuros, títulos, navegación |
| Azul tecnológico | `#1769AA` | Botones, enlaces, iconos |
| Cian | `#2CB8D6` | Acentos, gradientes, hover |
| Blanco | `#FFFFFF` | Fondo principal |
| Gris muy claro | `#F3F7FA` | Fondos alternos, tarjetas |
| Gris oscuro | `#17212B` | Texto principal, footer |

**Tipografía:** Space Grotesk (títulos, geométrica y tecnológica) + Inter (cuerpo de texto, muy legible).

**Logotipo:** se usa tal cual fue proporcionado, sin deformar ni recolorear, en navbar, hero y footer.

---

## 🧩 Secciones incluidas

1. Navbar (sticky, con menú hamburguesa en móvil)
2. Hero con elemento visual de circuitos/datos animado
3. Servicios (8 tarjetas: ERP, CRM, Tiendas Online, Almacén, Educativos, Ventas y Compras, Apps Móviles, Páginas Web)
4. Soluciones a medida (con mockup de dashboard)
5. Cómo trabajamos (proceso en 4 pasos)
6. Portafolio / proyectos demostrativos (identificados como tales, sin clientes inventados)
7. Tecnologías (stack real, editable)
8. Por qué NeptunData (beneficios)
9. CTA final de conversión
10. Contacto (formulario + canales)
11. Footer

## ✏️ Contenido a personalizar antes de publicar

El documento de especificaciones indica no inventar clientes, cifras ni certificaciones. Antes de publicar, reemplaza:

- `contacto@neptundata.com` y el número de WhatsApp en `index.html` (sección `#contacto` y footer) por los datos reales.
- Los proyectos del portafolio (`#proyectos`) — actualmente son **conceptuales/demostrativos**, tal como pide el documento — por casos reales cuando estén disponibles.
- El stack tecnológico (`#tecnologias`) por las tecnologías que el equipo realmente utiliza.
- El envío del formulario de contacto (`js/script.js`, función del `submit`) — actualmente solo muestra un mensaje de confirmación y registra los datos en consola (modo demo). Para producción, conéctalo a un backend, a un servicio como Formspree/EmailJS, o a tu propio endpoint.

## 📱 Responsive

El diseño está optimizado primero para escritorio, con breakpoints en `1080px`, `940px` y `640px` que adaptan las tarjetas a columnas, activan el menú hamburguesa y apilan el contenido para tablet y móvil.

## ♿ Accesibilidad

- Contraste de color conforme a la paleta de marca.
- Estados de foco visibles (`:focus-visible`).
- `prefers-reduced-motion` respetado (desactiva animaciones si el usuario lo prefiere).
- Formulario con `label` asociado a cada campo.
