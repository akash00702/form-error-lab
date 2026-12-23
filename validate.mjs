const workshops = new Set(['layout', 'javascript', 'accessibility']);

export function validate({ name = '', email = '', workshop = '' } = {}) {
  const errors = {};
  const cleanName = name.trim();
  const cleanEmail = email.trim();
  if (!cleanName || [...cleanName].length > 80) {
    errors.name = 'Enter a name between 1 and 80 characters.';
  }
  if (!cleanEmail || cleanEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(cleanEmail)) {
    errors.email = 'Enter an email in the format name@example.com.';
  }
  if (!workshops.has(workshop)) errors.workshop = 'Choose one of the listed workshops.';
  return errors;
}
