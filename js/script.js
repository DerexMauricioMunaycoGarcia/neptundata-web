document.addEventListener('DOMContentLoaded', () => {
  try {

  /* ---------------------------------------------------------
     Año dinámico en el footer
  --------------------------------------------------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------------------------------------------------
     Navbar: fondo sólido al hacer scroll
  --------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scrollProgress');

  const onScroll = () => {
    const scrollY = window.scrollY;
    navbar.classList.toggle('is-scrolled', scrollY > 40);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
    scrollProgress.style.width = progress + '%';
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------------------------------------------------
     Menú móvil (hamburguesa)
  --------------------------------------------------------- */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('is-open');
      navToggle.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------------------------------------------------------
     Resaltar enlace activo según la sección visible
  --------------------------------------------------------- */
  const sections = document.querySelectorAll('main section[id], .hero[id]');
  const navLinks = document.querySelectorAll('.navbar__link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  sections.forEach(section => sectionObserver.observe(section));

  /* ---------------------------------------------------------
     Animación de aparición al hacer scroll
  --------------------------------------------------------- */
  const revealEls = document.querySelectorAll('[data-reveal]');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = (index % 4) * 70 + 'ms';
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------------------------------------------------------
     Spotlight interactivo en el hero (sigue el cursor)
  --------------------------------------------------------- */
  const hero = document.getElementById('inicio');
  const spotlight = document.getElementById('heroSpotlight');

  if (hero && spotlight) {
    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      hero.style.setProperty('--mx', x + '%');
      hero.style.setProperty('--my', y + '%');
    });
  }

  /* ---------------------------------------------------------
     Contadores animados en las estadísticas del hero
  --------------------------------------------------------- */
  const counters = document.querySelectorAll('[data-count]');

  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1400;

    el.textContent = '0' + suffix; // el HTML trae el valor final por defecto; JS anima desde 0
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });

  counters.forEach(counter => counterObserver.observe(counter));

  /* ---------------------------------------------------------
     Línea de progreso animada en "Cómo trabajamos"
  --------------------------------------------------------- */
  const processLine = document.getElementById('processLine');

  if (processLine) {
    const lineObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          processLine.classList.add('is-filled');
          lineObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    lineObserver.observe(processLine);
  }

  /* ---------------------------------------------------------
     Botón "volver arriba"
  --------------------------------------------------------- */
  const backToTop = document.getElementById('backToTop');

  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('is-visible', window.scrollY > 600);
    }, { passive: true });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------------------------------------------------------
     Formulario de contacto → envía la consulta directo a WhatsApp
  --------------------------------------------------------- */
  const form = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');
  const WHATSAPP_NUMBER = '51945949674'; // Número comercial que recibe las consultas del formulario

  const sendWhatsappBtn = document.getElementById('sendWhatsapp');

  if (sendWhatsappBtn) {
    sendWhatsappBtn.addEventListener('click', () => {
      if (!form.checkValidity()) {
        formNote.textContent = 'Por favor completa los campos obligatorios.';
        formNote.style.color = '#c0392b';
        form.reportValidity();
        return;
      }

      const data = Object.fromEntries(new FormData(form).entries());

      // Convierte el value del <select> en el texto visible (ej: "erp" -> "ERP")
      const solutionSelect = document.getElementById('fsolution');
      const solutionLabel = solutionSelect.selectedOptions.length
        ? solutionSelect.selectedOptions[0].text
        : '';
      const solucionFinal = (solutionLabel && solutionLabel !== 'Selecciona una opción') ? solutionLabel : '-';

      // Cabecera de marca (WhatsApp no permite adjuntar imágenes vía enlace,
      // así que se simula con texto en negrita + emoji a modo de "logo")
      const lines = [
        '🦅 *NEPTUNDATA*',
        '_Nueva consulta desde la web_',
        '───────────────',
        `*Nombre:* ${data.nombre || '-'}`,
        `*Empresa:* ${data.empresa || '-'}`,
        `*Correo:* ${data.correo || '-'}`,
        `*Teléfono:* ${data.telefono || '-'}`,
        `*Tipo de solución:* ${solucionFinal}`,
        `*Mensaje:* ${data.mensaje || '-'}`,
      ];

      const whatsappText = encodeURIComponent(lines.join('\n'));
      const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappText}`;

      formNote.textContent = 'Abriendo WhatsApp para enviar tu consulta...';
      formNote.style.color = '#1769AA';

      window.open(whatsappURL, '_blank', 'noopener');
      form.reset();
    });
  }

  } catch (err) {
    // Si algo falla arriba, no debe impedir que el resto de la página funcione
    console.error('NeptunData: error al inicializar el script', err);
  }

  /* ---------------------------------------------------------
     Red de seguridad: garantiza que TODO el contenido con
     animación de aparición se muestre, pase lo que pase
     (aunque el observador de scroll falle o tarde)
  --------------------------------------------------------- */
  setTimeout(() => {
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      el.classList.add('is-visible');
    });
  }, 2500);

});