import { validate } from './validate.mjs';

const fields = [
  ['name', 'Display name'],
  ['email', 'Email'],
  ['workshop', 'Workshop']
];
const form = document.querySelector('#registration');
const summary = document.querySelector('#error-summary');
const heading = document.querySelector('#summary-heading');
const list = document.querySelector('#error-list');
const status = document.querySelector('#status');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  status.textContent = '';
  list.replaceChildren();
  const errors = validate(Object.fromEntries(fields.map(([id]) => [id, document.getElementById(id).value])));
  const count = Object.keys(errors).length;
  summary.hidden = count === 0;
  heading.textContent = count === 1 ? 'Fix 1 field' : 'Fix ' + count + ' fields';
  for (const [id, label] of fields) {
    const field = document.getElementById(id);
    const inline = document.getElementById(id + '-error');
    const error = errors[id];
    inline.textContent = error || '';
    inline.hidden = !error;
    if (!error) {
      field.removeAttribute('aria-invalid');
      field.removeAttribute('aria-describedby');
      continue;
    }
    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', inline.id);
    const link = document.createElement('a');
    link.href = '#' + id;
    link.textContent = label + ': ' + error;
    link.addEventListener('click', (e) => {
      e.preventDefault();
      field.focus();
    });
    const item = document.createElement('li');
    item.append(link);
    list.append(item);
  }
  if (count) summary.focus();
  else status.textContent = 'Demo accepted. No information was sent or saved.';
});
document.querySelector('#submit').disabled = false;
