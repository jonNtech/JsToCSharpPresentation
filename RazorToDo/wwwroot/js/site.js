(function () {
  // Razor Talking point #7: Razor can still use plain JavaScript for rich UI behavior without changing the backend architecture.
  const breakpointLabel = document.querySelector('[data-breakpoint-label]');
  const breakpointWidth = document.querySelector('[data-breakpoint-width]');
  const body = document.body;
  const accordionPanels = Array.from(document.querySelectorAll('[data-accordion]'));
  const toastHost = document.querySelector('[data-toast-host]');
  const taskList = document.querySelector('[data-task-list]');
  const taskCards = taskList ? Array.from(taskList.querySelectorAll('[data-task-card]')) : [];

  function getBreakpoint(width) {
    if (width < 768) return { key: 'mobile', text: 'Mobile under 768px' };
    if (width < 1024) return { key: 'tablet', text: 'Tablet from 768px to 1023px' };
    if (width < 1440) return { key: 'small-desktop', text: 'Small desktop from 1024px to 1439px' };
    return { key: 'large-desktop', text: 'Large desktop at 1440px and wider' };
  }

  function updateResponsiveState() {
    const width = window.innerWidth;
    const breakpoint = getBreakpoint(width);
    body.classList.remove('viewport-mobile', 'viewport-tablet', 'viewport-small-desktop', 'viewport-large-desktop');
    body.classList.add(`viewport-${breakpoint.key}`);
    if (breakpointLabel) breakpointLabel.textContent = `Current breakpoint: ${breakpoint.text}`;
    if (breakpointWidth) breakpointWidth.textContent = `${width}px`;
  }

  function setAccordionState(panel, isOpen) {
    const button = panel.querySelector('[data-accordion-button]');
    panel.classList.toggle('accordion-open', isOpen);
    if (button) button.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  }

  function showToast(message) {
    if (!toastHost || !message) return;
    const toast = document.createElement('div');
    toast.className = 'toast-message';
    toast.textContent = message;
    toastHost.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('toast-visible'));
    window.setTimeout(() => {
      toast.classList.remove('toast-visible');
      window.setTimeout(() => toast.remove(), 120);
    }, 4000);
  }

  function validateField(field) {
    const rules = (field.dataset.validate || '').split(' ').filter(Boolean);
    let message = '';
    const value = field.value.trim();

    if (rules.includes('required') && !value) {
      message = 'This field is required.';
    } else if (rules.includes('email') && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      message = 'Enter a valid email address.';
    }

    field.classList.toggle('input-invalid', Boolean(message));
    return message;
  }

  function setupValidation() {
    const forms = document.querySelectorAll('[data-validate-form]');
    forms.forEach((form) => {
      const summary = form.querySelector('[data-validation-summary]');
      const fields = Array.from(form.querySelectorAll('[data-validate]'));

      fields.forEach((field) => {
        field.addEventListener('input', () => validateField(field));
      });

      form.addEventListener('submit', (event) => {
        const errors = fields.map(validateField).filter(Boolean);

        if (errors.length > 0) {
          event.preventDefault();
          if (summary) {
            summary.textContent = errors[0];
            summary.hidden = false;
          }
          showToast(errors[0]);
        } else if (summary) {
          summary.hidden = true;
          summary.textContent = '';
        }
      });
    });
  }

  function setupTaskFilters() {
    if (!taskList || taskCards.length === 0) return;

    const statusFilter = document.querySelector('[data-task-filter="status"]');
    const dayFilter = document.querySelector('[data-task-filter="day"]');
    const sortFilter = document.querySelector('[data-task-filter="sort"]');
    const dayOrder = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

    function applyFilters() {
      const statusValue = statusFilter ? statusFilter.value : 'all';
      const dayValue = dayFilter ? dayFilter.value : 'all';
      const sortValue = sortFilter ? sortFilter.value : 'scheduledDay';

      const visibleCards = taskCards.filter((card) => {
        const matchesStatus = statusValue === 'all' || card.dataset.status === statusValue;
        const matchesDay = dayValue === 'all' || card.dataset.day === dayValue;
        const visible = matchesStatus && matchesDay;
        card.hidden = !visible;
        return visible;
      });

      visibleCards.sort((a, b) => {
        if (sortValue === 'title') {
          return (a.dataset.title || '').localeCompare(b.dataset.title || '');
        }

        if (sortValue === 'status') {
          return (a.dataset.status || '').localeCompare(b.dataset.status || '');
        }

        return dayOrder.indexOf(a.dataset.day || '') - dayOrder.indexOf(b.dataset.day || '');
      });

      visibleCards.forEach((card) => taskList.appendChild(card));
    }

    [statusFilter, dayFilter, sortFilter].forEach((control) => {
      if (control) control.addEventListener('change', applyFilters);
    });

    applyFilters();
  }

  accordionPanels.forEach((panel) => {
    const button = panel.querySelector('[data-accordion-button]');
    if (!button) return;
    button.addEventListener('click', () => {
      accordionPanels.forEach((otherPanel) => setAccordionState(otherPanel, otherPanel === panel));
    });
  });

  setupValidation();
  setupTaskFilters();
  window.addEventListener('resize', updateResponsiveState);
  updateResponsiveState();

  if (toastHost && toastHost.dataset.serverToast) {
    showToast(toastHost.dataset.serverToast);
  }
})();
