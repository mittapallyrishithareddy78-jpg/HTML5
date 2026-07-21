const navToggle = document.querySelector('.nav-toggle');
const primaryNav = document.querySelector('#primary-navigation');
const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');

if (navToggle && primaryNav) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    primaryNav.classList.toggle('is-open');
  });
}

function showFormMessage(message, type = 'success') {
  formStatus.textContent = message;
  formStatus.className = `form-status form-status--${type}`;
}

function clearFieldError(field) {
  field.removeAttribute('aria-invalid');
  const error = document.getElementById(`${field.id}-error`);
  if (error) {
    error.textContent = '';
    error.setAttribute('aria-hidden', 'true');
  }
}

function setFieldError(field, message) {
  field.setAttribute('aria-invalid', 'true');
  const error = document.getElementById(`${field.id}-error`);
  if (error) {
    error.textContent = message;
    error.setAttribute('aria-hidden', 'false');
  }
}

function validateField(field) {
  const value = field.value.trim();
  if (!value) {
    setFieldError(field, 'This field is required.');
    return false;
  }

  if (field.type === 'email') {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(value)) {
      setFieldError(field, 'Please enter a valid email address.');
      return false;
    }
  }

  clearFieldError(field);
  return true;
}

if (contactForm) {
  const requiredFields = contactForm.querySelectorAll('[aria-required="true"]');

  requiredFields.forEach((field) => {
    field.addEventListener('input', () => validateField(field));
  });

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    let valid = true;

    requiredFields.forEach((field) => {
      valid = validateField(field) && valid;
    });

    if (!valid) {
      showFormMessage('Please correct the highlighted errors before sending.', 'error');
      return;
    }

    contactForm.reset();
    requiredFields.forEach(clearFieldError);
    showFormMessage('Thank you! Your message has been sent successfully.', 'success');
  });
}
