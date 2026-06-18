/* ==========================================================================
   PORTFOLIO — JS principal
   Vanilla JS, sin dependencias externas.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ----------------------------------------------------------------
     1. Menú de navegación móvil
     ---------------------------------------------------------------- */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
    });

    // Cerrar el menú al pulsar un enlace (mejora UX en móvil)
    navMenu.querySelectorAll('.navbar__link').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Abrir menú');
      });
    });
  }

  /* ----------------------------------------------------------------
     2. Año dinámico en el footer
     ---------------------------------------------------------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ----------------------------------------------------------------
     3. Formulario de contacto (Formspree)
     El action del <form> debe apuntar a tu endpoint de Formspree:
     https://formspree.io/f/TU_ID_DE_FORMSPREE
     ---------------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      if (!contactForm.checkValidity()) {
        formStatus.textContent = 'Revisa los campos marcados antes de enviar.';
        return;
      }

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      formStatus.textContent = 'Enviando...';

      try {
        const response = await fetch(contactForm.action, {
          method: 'POST',
          body: new FormData(contactForm),
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          formStatus.textContent = 'Mensaje enviado correctamente. Te responderé pronto.';
          contactForm.reset();
        } else {
          formStatus.textContent = 'No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme directamente por email.';
        }
      } catch (error) {
        formStatus.textContent = 'Error de conexión. Inténtalo de nuevo o escríbeme directamente por email.';
      } finally {
        submitBtn.disabled = false;
      }
    });
  }

});