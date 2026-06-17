/**
 * PORTAL WEB UNIVERSITARIO - LÓGICA DE INTERACCIONES DINÁMICAS
 * Vanilla JS / Accesible / Sin dependencias
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // 1. NAVEGACIÓN Y MENÚS
  // ==========================================================================

  // Selector de Idioma
  const langBtn = document.getElementById('lang-btn');
  const langDropdown = langBtn ? langBtn.nextElementSibling : null;

  if (langBtn && langDropdown) {
    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isExpanded = langBtn.getAttribute('aria-expanded') === 'true';
      langBtn.setAttribute('aria-expanded', !isExpanded);
      langDropdown.classList.toggle('open');
    });

    // Cerrar al hacer click fuera
    document.addEventListener('click', () => {
      langBtn.setAttribute('aria-expanded', 'false');
      langDropdown.classList.remove('open');
    });
  }

  // Menú Móvil Hamburger Toggle
  const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
  const primaryNavigation = document.getElementById('primary-navigation');

  if (mobileNavToggle && primaryNavigation) {
    mobileNavToggle.addEventListener('click', () => {
      const isOpened = mobileNavToggle.getAttribute('aria-expanded') === 'true';
      mobileNavToggle.setAttribute('aria-expanded', !isOpened);
      primaryNavigation.classList.toggle('open');
    });
  }

  // Accesibilidad y comportamiento de los Mega Menús en pantallas táctiles / clics
  const navTriggers = document.querySelectorAll('.nav-trigger');
  
  navTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      // Solo actuar por click en dispositivos pequeños o si es táctil
      if (window.innerWidth <= 768) {
        e.preventDefault();
        const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
        
        // Cerrar otros menús abiertos
        navTriggers.forEach(other => {
          if (other !== trigger) {
            other.setAttribute('aria-expanded', 'false');
          }
        });

        trigger.setAttribute('aria-expanded', !isExpanded);
      }
    });
  });

  // ==========================================================================
  // 2. BUSCADOR PREDICTIVO (MOCK)
  // ==========================================================================
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  // Base de datos de búsqueda simulada
  const dbPrograms = [
    { title: 'Ingeniería en Inteligencia Artificial', category: 'Ingeniería & Tecnología', href: '#programs-section' },
    { title: 'Administración de Negocios Globales', category: 'Negocios & Innovación', href: '#programs-section' },
    { title: 'Diseño y Tecnologías Digitales', category: 'Diseño & Medios', href: '#programs-section' },
    { title: 'Maestría en Data Science', category: 'Postgrados', href: '#programs-section' },
    { title: 'MBA en Innovación y Tecnología', category: 'Postgrados', href: '#programs-section' },
    { title: 'Bootcamp Desarrollo Web Full Stack', category: 'Educación Continua', href: '#programs-section' },
    { title: 'Biotecnología y Salud', category: 'Ingeniería & Tecnología', href: '#programs-section' },
    { title: 'Certificación en Ciberseguridad', category: 'Educación Continua', href: '#programs-section' }
  ];

  if (searchInput && searchResults) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      searchResults.innerHTML = '';

      if (query.length < 2) {
        searchResults.classList.remove('open');
        return;
      }

      // Filtrar coincidencias
      const matches = dbPrograms.filter(item => 
        item.title.toLowerCase().includes(query) || 
        item.category.toLowerCase().includes(query)
      );

      if (matches.length > 0) {
        matches.forEach(match => {
          const itemDiv = document.createElement('div');
          itemDiv.className = 'search-suggestion-item';
          itemDiv.innerHTML = `
            <span class="search-suggestion-title">${match.title}</span>
            <span class="search-suggestion-category">${match.category}</span>
          `;
          itemDiv.addEventListener('click', () => {
            searchInput.value = match.title;
            searchResults.classList.remove('open');
            // Desplazar al grid
            const targetElement = document.querySelector(match.href);
            if (targetElement) {
              targetElement.scrollIntoView({ behavior: 'smooth' });
              
              // Simular click de filtrado correspondiente
              let filterCat = 'all';
              if (match.category.includes('Ingeniería')) filterCat = 'Ingeniería';
              if (match.category.includes('Negocios')) filterCat = 'Negocios';
              if (match.category.includes('Diseño')) filterCat = 'Diseño';
              if (match.category.includes('Postgrados')) filterCat = 'Postgrado';
              if (match.category.includes('Continua')) filterCat = 'Continua';
              
              const targetFilterBtn = document.querySelector(`.filter-btn[data-filter="${filterCat}"]`);
              if (targetFilterBtn) targetFilterBtn.click();
            }
          });
          searchResults.appendChild(itemDiv);
        });
        searchResults.classList.add('open');
      } else {
        searchResults.innerHTML = `
          <div class="search-suggestion-item" style="cursor: default; color: #64748b;">
            No se encontraron programas coincidentes.
          </div>
        `;
        searchResults.classList.add('open');
      }
    });

    // Cerrar al presionar Escape o hacer click fuera
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        searchResults.classList.remove('open');
      }
    });

    document.addEventListener('click', (e) => {
      if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
        searchResults.classList.remove('open');
      }
    });
  }

  // ==========================================================================
  // 3. CONTADORES VISUALES DE SOCIAL PROOF (INTERSECTION OBSERVER)
  // ==========================================================================
  const statsSection = document.querySelector('.social-proof-section');
  const counters = document.querySelectorAll('.counter-value');

  const startCounters = () => {
    counters.forEach(counter => {
      const target = parseInt(counter.parentElement.parentElement.getAttribute('data-counter'), 10);
      const duration = 2000; // 2 segundos
      const stepTime = Math.abs(Math.floor(duration / target));
      let current = 0;

      const timer = setInterval(() => {
        current += 1;
        counter.textContent = current;
        if (current >= target) {
          counter.textContent = target;
          clearInterval(timer);
        }
      }, stepTime);
    });
  };

  if (statsSection && counters.length > 0) {
    let triggered = false;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !triggered) {
          startCounters();
          triggered = true;
        }
      });
    }, { threshold: 0.5 });

    observer.observe(statsSection);
  }

  // ==========================================================================
  // 4. GRID INTERACTIVO DE PROGRAMAS (FILTRADO)
  // ==========================================================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const programCards = document.querySelectorAll('.program-card');
  const programsGrid = document.getElementById('programs-grid');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Activar botón
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filterVal = btn.getAttribute('data-filter');

      // Animación de desvanecimiento del grid
      if (programsGrid) {
        programsGrid.style.opacity = '0';
      }

      setTimeout(() => {
        programCards.forEach(card => {
          const cardCat = card.getAttribute('data-category');
          if (filterVal === 'all' || cardCat === filterVal) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
        
        if (programsGrid) {
          programsGrid.style.opacity = '1';
        }
      }, 250);
    });
  });

  // Vinculación de los enlaces del Mega Menú hacia los filtros del Grid
  const megaLinks = document.querySelectorAll('.mega-links a[data-filter]');
  megaLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const filterVal = link.getAttribute('data-filter');
      const targetFilterBtn = document.querySelector(`.filter-btn[data-filter="${filterVal}"]`);
      if (targetFilterBtn) {
        targetFilterBtn.click();
      }
    });
  });

  // ==========================================================================
  // 5. CARRUSEL DE TESTIMONIOS (SLIDER)
  // ==========================================================================
  const testimonialTrack = document.getElementById('testimonial-track');
  const slides = document.querySelectorAll('.carousel-slide');
  const prevBtn = document.getElementById('prev-slide-btn');
  const nextBtn = document.getElementById('next-slide-btn');
  const indicatorsContainer = document.getElementById('carousel-indicators-container');

  let currentSlide = 0;
  const totalSlides = slides.length;

  const updateSlidePosition = () => {
    if (testimonialTrack) {
      testimonialTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    }

    // Actualizar indicadores
    const indicators = indicatorsContainer.querySelectorAll('.indicator');
    indicators.forEach((ind, index) => {
      if (index === currentSlide) {
        ind.classList.add('active');
        ind.setAttribute('aria-selected', 'true');
      } else {
        ind.classList.remove('active');
        ind.setAttribute('aria-selected', 'false');
      }
    });

    // Actualizar etiquetas accesibles de slides
    slides.forEach((slide, index) => {
      if (index === currentSlide) {
        slide.setAttribute('aria-hidden', 'false');
      } else {
        slide.setAttribute('aria-hidden', 'true');
      }
    });
  };

  if (prevBtn && nextBtn && totalSlides > 0) {
    // Siguiente slide
    nextBtn.addEventListener('click', () => {
      currentSlide = (currentSlide + 1) % totalSlides;
      updateSlidePosition();
    });

    // Anterior slide
    prevBtn.addEventListener('click', () => {
      currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
      updateSlidePosition();
    });

    // Click en indicadores
    if (indicatorsContainer) {
      indicatorsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('indicator')) {
          currentSlide = parseInt(e.target.getAttribute('data-slide'), 10);
          updateSlidePosition();
        }
      });
    }

    // Desplazamiento automático lento
    let autoPlay = setInterval(() => {
      currentSlide = (currentSlide + 1) % totalSlides;
      updateSlidePosition();
    }, 8000);

    // Pausar autoplay al hacer foco o interactuar
    const stopAutoPlay = () => clearInterval(autoPlay);
    prevBtn.addEventListener('mouseenter', stopAutoPlay);
    nextBtn.addEventListener('mouseenter', stopAutoPlay);
    if (indicatorsContainer) indicatorsContainer.addEventListener('mouseenter', stopAutoPlay);
  }

  // ==========================================================================
  // 6. VALIDACIÓN DE FORMULARIO Y MOCK DE BACKEND TRIPLE ACCIÓN
  // ==========================================================================
  const leadForm = document.getElementById('admission-lead-form');
  const formOverlay = document.getElementById('form-overlay');
  
  // Stages del mock backend
  const stageDb = document.getElementById('stage-db');
  const stageCrm = document.getElementById('stage-crm');
  const stageEmail = document.getElementById('stage-email');
  const successScreen = document.getElementById('success-screen');
  const successEmailDisplay = document.getElementById('success-email-display');
  const overlayCloseBtn = document.getElementById('overlay-close-btn');

  // Funciones de validación
  const validateField = (input, errorMsgId) => {
    const errorEl = document.getElementById(errorMsgId);
    let isValid = input.checkValidity();

    // Validaciones custom adicionales
    if (input.type === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      isValid = emailRegex.test(input.value);
    }

    if (isValid) {
      input.classList.remove('is-invalid');
      if (errorEl) errorEl.style.display = 'none';
      return true;
    } else {
      input.classList.add('is-invalid');
      if (errorEl) errorEl.style.display = 'block';
      return false;
    }
  };

  if (leadForm) {
    // Validación inline al salir del foco (blur)
    const nameInput = document.getElementById('lead-name');
    const emailInput = document.getElementById('lead-email');
    const phoneInput = document.getElementById('lead-phone');
    const programSelect = document.getElementById('lead-program');
    const consentCheck = document.getElementById('lead-consent');

    nameInput.addEventListener('blur', () => validateField(nameInput, 'name-error'));
    emailInput.addEventListener('blur', () => validateField(emailInput, 'email-error'));
    phoneInput.addEventListener('blur', () => validateField(phoneInput, 'phone-error'));
    programSelect.addEventListener('change', () => validateField(programSelect, 'program-error'));
    consentCheck.addEventListener('change', () => validateField(consentCheck, 'consent-error'));

    // Envío del formulario
    leadForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Validar todos los campos antes de proceder
      const isNameValid = validateField(nameInput, 'name-error');
      const isEmailValid = validateField(emailInput, 'email-error');
      const isPhoneValid = validateField(phoneInput, 'phone-error');
      const isProgramValid = validateField(programSelect, 'program-error');
      const isConsentValid = validateField(consentCheck, 'consent-error');

      if (isNameValid && isEmailValid && isPhoneValid && isProgramValid && isConsentValid) {
        // Formulario válido: Abrir overlay de simulación de backend
        successEmailDisplay.textContent = emailInput.value;
        formOverlay.classList.add('open');
        formOverlay.setAttribute('aria-hidden', 'false');
        
        // Reset de estados del overlay
        stageDb.classList.add('active');
        stageCrm.classList.remove('active');
        stageEmail.classList.remove('active');
        successScreen.classList.remove('active');

        // --- TRIPLE ACCIÓN ASÍNCRONA SIMULADA ---
        
        // Paso 1: Almacenar localmente (Simula BD local PostgreSQL/MongoDB)
        setTimeout(() => {
          const leadData = {
            id: Date.now(),
            name: nameInput.value,
            email: emailInput.value,
            phone: phoneInput.value,
            program: programSelect.value,
            timestamp: new Date().toISOString()
          };

          // Guardar en localStorage
          const existingLeads = JSON.parse(localStorage.getItem('university_leads') || '[]');
          existingLeads.push(leadData);
          localStorage.setItem('university_leads', JSON.stringify(existingLeads));
          console.log('[Mock DB] Lead guardado exitosamente:', leadData);

          // Transición al Paso 2
          stageDb.classList.remove('active');
          stageCrm.classList.add('active');

          // Paso 2: Despachar payload al CRM (Simula Webhook a Salesforce)
          setTimeout(() => {
            const payload = {
              source: 'admissions_landing_2026',
              lead_details: leadData,
              secure_token: document.querySelector('input[name="_csrf_token"]').value
            };
            console.log('[Mock CRM Webhook] Payload enviado exitosamente:', payload);

            // Transición al Paso 3
            stageCrm.classList.remove('active');
            stageEmail.classList.add('active');

            // Paso 3: Disparar correo de bienvenida (Simula servidor transaccional SMTP)
            setTimeout(() => {
              console.log('[Mock Email] Enviando correo de bienvenida a ' + leadData.email);

              // Transición a pantalla final de éxito
              stageEmail.classList.remove('active');
              successScreen.classList.add('active');
            }, 1200);

          }, 1500);

        }, 1200);
      }
    });
  }

  // Cerrar overlay de éxito
  if (overlayCloseBtn && formOverlay && leadForm) {
    overlayCloseBtn.addEventListener('click', () => {
      formOverlay.classList.remove('open');
      formOverlay.setAttribute('aria-hidden', 'true');
      leadForm.reset();
      
      // Resetear clases de validación
      const inputs = leadForm.querySelectorAll('.form-control, .form-checkbox');
      inputs.forEach(input => {
        input.classList.remove('is-invalid');
      });
    });
  }
});
