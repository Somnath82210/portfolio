const navigation = document.getElementById('navigation');
const menuToggle = document.querySelector('.menu-toggle');
const narrowScreen = window.matchMedia('(max-width: 52rem)');

function closeMenu() {
  menuToggle.setAttribute('aria-expanded', 'false');
  navigation.toggleAttribute('data-collapsed', true);
}

closeMenu();
menuToggle.hidden = false;

menuToggle.addEventListener('click', () => {
  const opening = menuToggle.getAttribute('aria-expanded') === 'false';
  menuToggle.setAttribute('aria-expanded', String(opening));
  navigation.toggleAttribute('data-collapsed', !opening);
});

navigation.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link || !narrowScreen.matches) return;

  closeMenu();
  if (link.hash) {
    const destination = document.getElementById(link.hash.slice(1));
    destination.setAttribute('tabindex', '-1');
    destination.focus({ preventScroll: true });
  } else {
    menuToggle.focus();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && narrowScreen.matches && menuToggle.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuToggle.focus();
  }
});

narrowScreen.addEventListener('change', closeMenu);

const filters = document.querySelector('.filters');
const filterButtons = [...filters.querySelectorAll('button')];
const projects = [...document.querySelectorAll('#project-archive > li')];
const filterStatus = document.getElementById('filter-status');

function showProjects(category) {
  let count = 0;
  for (const project of projects) {
    project.hidden = category !== 'all' && project.dataset.category !== category;
    if (!project.hidden) count += 1;
  }
  for (const button of filterButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === category));
  }
  filterStatus.textContent = `Showing ${count} ${count === 1 ? 'project' : 'projects'}.`;
}

filters.hidden = false;
for (const button of filterButtons) {
  button.addEventListener('click', () => showProjects(button.dataset.filter));
}

function revealLinkedProject(hash) {
  const project = document.getElementById(hash.slice(1));
  if (projects.includes(project) && project.hidden) showProjects('all');
}

document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (link) revealLinkedProject(link.hash);
});

window.addEventListener('hashchange', () => {
  const project = document.getElementById(window.location.hash.slice(1));
  if (projects.includes(project) && project.hidden) {
    revealLinkedProject(window.location.hash);
    project.scrollIntoView();
  }
});
