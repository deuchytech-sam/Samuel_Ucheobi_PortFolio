// Rotating job titles under the name. Edit ROLES to change them.
const ROLES = ['Full Stack Engineer', 'Flutter Developer', 'Android & iOS Developer', 'API & Firebase Expert'];

export function initRoles() {
  const element = document.getElementById('typed');
  let role = 0;
  let length = ROLES[0].length;
  let step = -1; // -1 deletes, 1 types

  function tick() {
    length += step;
    element.textContent = ROLES[role].slice(0, length) || ' ';

    let wait = step > 0 ? 70 : 35;
    if (step > 0 && length >= ROLES[role].length) {
      step = -1;
      wait = 1800;
    } else if (step < 0 && length <= 0) {
      step = 1;
      role = (role + 1) % ROLES.length;
      wait = 300;
    }
    setTimeout(tick, wait);
  }

  setTimeout(tick, 1800);
}
