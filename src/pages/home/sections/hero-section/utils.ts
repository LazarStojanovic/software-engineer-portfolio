/**
 * Scrolls to the projects section smoothly.
 */
export const scrollToProjects = (): void => {
  const projectsSection = document.getElementById('projects');
  if (projectsSection) {
    projectsSection.scrollIntoView({ behavior: 'smooth' });
  }
};
