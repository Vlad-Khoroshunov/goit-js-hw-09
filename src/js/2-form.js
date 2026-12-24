const storageKey = 'feedback-form-state';

let formState = { email: '', message: '' };

const form = document.querySelector('.feedback-form');

restoreForm();

form.addEventListener('input', handleInput);
form.addEventListener('submit', handleSubmit);

function restoreForm() {
  const savedState = JSON.parse(localStorage.getItem(storageKey));
  if (!savedState) return;

  formState.email = savedState.email ?? '';
  formState.message = savedState.message ?? '';

  form.elements.email.value = formState.email;
  form.elements.message.value = formState.message;
}

function handleInput(event) {
  const { name, value } = event.target;

  formState[name] = value.trim();
  localStorage.setItem(storageKey, JSON.stringify(formState));
}

function handleSubmit(event) {
  event.preventDefault();

  if (!formState.email || !formState.message) {
    alert('Fill please all fields');
    return;
  }

  console.log(formState);

  localStorage.removeItem(storageKey);
  formState = { email: '', message: '' };
  form.reset();
}
