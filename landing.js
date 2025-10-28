// Smooth scroll to the Projects section when button is clicked
document.getElementById('viewProjectsBtn').addEventListener('click', function () {
  const projectsSection = document.getElementById('projects');
  projectsSection.scrollIntoView({ behavior: 'smooth' });
});
