const form = document.getElementById('signup-form');
const feedback = document.getElementById('form-feedback');
const statInscritos = document.getElementById('stat-inscritos');

function animateStat() {
  const target = 2134 + Math.floor(Math.random() * 30);
  let current = 2100;
  const step = () => {
    current += Math.random() * 10;
    if (current >= target) {
      statInscritos.textContent = target.toLocaleString('es-CL');
      return;
    }
    statInscritos.textContent = Math.floor(current).toLocaleString('es-CL');
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function validateForm(data) {
  const values = Object.fromEntries(data.entries());
  if (!values.name || !values.email || !values.city || !values.role) {
    return 'Completa los campos obligatorios marcados con *';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    return 'Ingrese un correo válido';
  }
  return '';
}

function handleSubmit(event) {
  event.preventDefault();
  feedback.textContent = '';
  feedback.className = 'form-feedback';

  const formData = new FormData(form);
  const error = validateForm(formData);

  if (error) {
    feedback.textContent = error;
    feedback.classList.add('error');
    return;
  }

  feedback.textContent = '¡Gracias! Guardamos tu inscripción. Revisa tu correo para el kit de bienvenida.';
  feedback.classList.add('success');
  form.reset();
}

form?.addEventListener('submit', handleSubmit);
window.addEventListener('DOMContentLoaded', animateStat);
