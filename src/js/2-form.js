const storageKey = 'feedback-form-state';

let formData = { email: '', message: '' };

const form = document.querySelector('.feedback-form');

restoreForm();

form.addEventListener('input', handleInput);
form.addEventListener('submit', handleSubmit);

function restoreForm() {
  const savedData = JSON.parse(localStorage.getItem(storageKey));
  if (!savedData) return;

  formData.email = savedData.email ?? '';
  formData.message = savedData.message ?? '';

  form.elements.email.value = formData.email;
  form.elements.message.value = formData.message;
}

function handleInput(event) {
  const { name, value } = event.target;

  formData[name] = value.trim();
  localStorage.setItem(storageKey, JSON.stringify(formData));
}

function handleSubmit(event) {
  event.preventDefault();

  if (!formData.email || !formData.message) {
    alert('Fill please all fields');
    return;
  }

  console.log(formData);

  localStorage.removeItem(storageKey);
  formData = { email: '', message: '' };
  form.reset();
}
