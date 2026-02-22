(function () {
  'use strict';

  // Footer year
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('is-open');
    });
    document.addEventListener('click', function (e) {
      if (!toggle.contains(e.target) && !links.contains(e.target)) {
        links.classList.remove('is-open');
      }
    });
  }

  // Project details toggle
  var projectToggles = document.querySelectorAll('.project-toggle');
  projectToggles.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var projectId = this.getAttribute('data-project');
      var details = document.getElementById(projectId);
      if (details) {
        var isActive = details.classList.contains('active');
        if (isActive) {
          details.classList.remove('active');
          this.classList.remove('active');
          this.textContent = 'View Details';
        } else {
          details.classList.add('active');
          this.classList.add('active');
          this.textContent = 'Hide Details';
        }
      }
    });
  });
})();
