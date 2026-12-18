// ЛР №7, завдання 2: форма зворотного зв'язку, стан зберігається в localStorage
// Автор: Соколан Валерій, ІК-43

const STORAGE_KEY = 'feedback-form-state';

const form = document.querySelector('.feedback-form');
const formData = { email: '', message: '' };

// Відновлення стану при завантаженні сторінки (без undefined у полях)
function restoreForm() {
  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch {
    saved = null;
  }
  if (!saved) return;

  formData.email = saved.email ?? '';
  formData.message = saved.message ?? '';
  form.elements.email.value = formData.email;
  form.elements.message.value = formData.message;
}

// Делегування: один слухач input на формі
form.addEventListener('input', (event) => {
  const { name, value } = event.target;
  if (!(name in formData)) return;

  formData[name] = value.trim();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (formData.email === '' || formData.message === '') {
    alert('Fill please all fields');
    return;
  }

  console.log(formData);
  localStorage.removeItem(STORAGE_KEY);
  formData.email = '';
  formData.message = '';
  form.reset();
});

restoreForm();
