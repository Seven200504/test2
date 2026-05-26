document.addEventListener('DOMContentLoaded', () => {

  // === State ===
  let currentLang = 'zh';

  // === DOM Elements ===
  const navbar = document.getElementById('navbar');
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navLinks');
  const backToTop = document.getElementById('backToTop');
  const langToggle = document.getElementById('langToggle');
  const allNavLinks = navLinks.querySelectorAll('a[data-section]');

  // === Navbar scroll effect ===
  function updateNavbar() {
    const scrolled = window.scrollY > 60;
    navbar.classList.toggle('scrolled', scrolled);
  }

  // === Active nav link on scroll ===
  function updateActiveNav() {
    const sections = document.querySelectorAll('[data-section-id]');
    let current = '';
    const offset = 120;

    sections.forEach(section => {
      const top = section.getBoundingClientRect().top + window.scrollY;
      if (window.scrollY + offset >= top) {
        current = section.getAttribute('data-section-id');
      }
    });

    allNavLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('data-section') === current);
    });
  }

  // === Smooth scroll to section ===
  allNavLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('data-section');
      const target = document.querySelector(`[data-section-id="${targetId}"]`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        // Close mobile menu
        navLinks.classList.remove('mobile-open');
      }
    });
  });

  // === Mobile menu toggle ===
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('mobile-open');
  });

  // Close mobile menu on outside click
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target)) {
      navLinks.classList.remove('mobile-open');
    }
  });

  // === Back to top ===
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Show/hide back-to-top
  function updateBackToTop() {
    backToTop.style.display = window.scrollY > 600 ? 'inline-flex' : 'none';
  }

  // === Expand/Collapse experience details ===
  document.querySelectorAll('.exp-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.exp-card');
      const details = card.querySelector('.exp-details');
      const expanded = !details.classList.contains('open');

      details.classList.toggle('open', expanded);
      btn.classList.toggle('open', expanded);

      // Update text
      const expandText = currentLang === 'zh' ? '展开详情' : 'Expand';
      const collapseText = currentLang === 'zh' ? '收起' : 'Collapse';
      const textEl = btn.querySelector('span');
      textEl.textContent = expanded ? collapseText : expandText;
    });
  });

  // === Fade-in on scroll (Intersection Observer) ===
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px',
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // === Language switching ===
  function switchLanguage(lang) {
    currentLang = lang;
    const t = i18n[lang];

    // Update lang toggle button
    langToggle.textContent = lang === 'zh' ? 'EN' : '中文';

    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (t[key] !== undefined) {
        el.textContent = t[key];
      }
    });

    // Update HTML lang attribute
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

    // Update experience toggle buttons
    document.querySelectorAll('.exp-toggle span').forEach(span => {
      const details = span.closest('.exp-card').querySelector('.exp-details');
      span.textContent = details.classList.contains('open') ? t.collapse : t.expand;
    });

    // Update about tags
    const aboutTagsContainer = document.getElementById('aboutTags');
    if (aboutTagsContainer) {
      aboutTagsContainer.innerHTML = t.about_tags.map(tag => `<span class="about-tag">${tag}</span>`).join('');
    }

    // Update education courses
    updateEducationCourses(lang);

    // Update experience items
    updateExperienceItems(lang);

    // Update competition items
    updateCompetitionItems(lang);

    // Update research items
    updateResearchItems(lang);

    // Update campus items
    updateCampusItems(lang);

    // Update skills
    updateSkills(lang);

    // Update interests
    updateInterests(lang);
  }

  function updateEducationCourses(lang) {
    const t = i18n[lang];

    // CUHKSZ courses
    const cuhkszCourses = document.getElementById('cuhkszCourses');
    if (cuhkszCourses) {
      cuhkszCourses.innerHTML = t.edu_cuhksz_courses.map(c => `<span class="course-tag">${c}</span>`).join('');
    }

    // Berkeley courses
    const berkeleyCourses = document.getElementById('berkeleyCourses');
    if (berkeleyCourses) {
      berkeleyCourses.innerHTML = t.edu_berkeley_courses.map(c => `<span class="course-tag">${c}</span>`).join('');
    }
  }

  function updateExperienceItems(lang) {
    const t = i18n[lang];
    for (let i = 1; i <= 7; i++) {
      const card = document.getElementById(`expCard${i}`);
      if (!card) continue;

      // Title
      const title = card.querySelector(`[data-i18n="exp_${i}_title"]`);
      if (title) title.textContent = t[`exp_${i}_title`];

      // Company
      const company = card.querySelector(`[data-i18n="exp_${i}_company"]`);
      if (company) company.textContent = t[`exp_${i}_company`];

      // Role
      const role = card.querySelector(`[data-i18n="exp_${i}_role"]`);
      if (role) role.textContent = t[`exp_${i}_role`];

      // Date
      const date = card.querySelector(`[data-i18n="exp_${i}_date"]`);
      if (date) date.textContent = t[`exp_${i}_date`];

      // Award
      const award = card.querySelector(`[data-i18n="exp_${i}_award"]`);
      if (award && t[`exp_${i}_award`]) award.textContent = t[`exp_${i}_award`];

      // Details
      const detailsList = card.querySelector('.exp-details ul');
      if (detailsList && t[`exp_${i}_details`]) {
        detailsList.innerHTML = t[`exp_${i}_details`].map(d => `<li>${d}</li>`).join('');
      }
    }
  }

  function updateCompetitionItems(lang) {
    const t = i18n[lang];
    for (let i = 1; i <= 10; i++) {
      const card = document.getElementById(`compCard${i}`);
      if (!card) continue;

      const name = card.querySelector(`[data-i18n="comp_${i}_name"]`);
      if (name) name.textContent = t[`comp_${i}_name`];

      const award = card.querySelector(`[data-i18n="comp_${i}_award"]`);
      if (award) award.textContent = t[`comp_${i}_award`];

      const role = card.querySelector(`[data-i18n="comp_${i}_role"]`);
      if (role) role.textContent = t[`comp_${i}_role`];

      const desc = card.querySelector(`[data-i18n="comp_${i}_desc"]`);
      if (desc) desc.textContent = t[`comp_${i}_desc`];
    }
  }

  function updateResearchItems(lang) {
    const t = i18n[lang];
    for (let i = 1; i <= 1; i++) {
      const name = document.querySelector(`[data-i18n="res_${i}_name"]`);
      if (name) name.textContent = t[`res_${i}_name`];

      const role = document.querySelector(`[data-i18n="res_${i}_role"]`);
      if (role) role.textContent = t[`res_${i}_role`];

      const date = document.querySelector(`[data-i18n="res_${i}_date"]`);
      if (date) date.textContent = t[`res_${i}_date`];

      const detailsList = document.getElementById('researchDetails');
      if (detailsList && t[`res_${i}_details`]) {
        detailsList.innerHTML = t[`res_${i}_details`].map(d => `<li>${d}</li>`).join('');
      }
    }
  }

  function updateCampusItems(lang) {
    const t = i18n[lang];
    for (let i = 1; i <= 5; i++) {
      const card = document.getElementById(`campusItem${i}`);
      if (!card) continue;

      const name = card.querySelector(`[data-i18n="campus_${i}_name"]`);
      if (name) name.textContent = t[`campus_${i}_name`];

      const role = card.querySelector(`[data-i18n="campus_${i}_role"]`);
      if (role) role.textContent = t[`campus_${i}_role`];

      const desc = card.querySelector(`[data-i18n="campus_${i}_desc"]`);
      if (desc) desc.textContent = t[`campus_${i}_desc`];
    }
  }

  function updateSkills(lang) {
    const t = i18n[lang];
    const skillsProg = document.getElementById('skillsProg');
    const skillsQuant = document.getElementById('skillsQuant');
    const skillsTools = document.getElementById('skillsTools');
    const skillsLang = document.getElementById('skillsLang');
    const skillsCert = document.getElementById('skillsCert');

    if (skillsProg) skillsProg.innerHTML = t.skills_programming.map(s => `<span class="skill-tag">${s}</span>`).join('');
    if (skillsQuant) skillsQuant.innerHTML = t.skills_quant.map(s => `<span class="skill-tag accent">${s}</span>`).join('');
    if (skillsTools) skillsTools.innerHTML = t.skills_tools.map(s => `<span class="skill-tag">${s}</span>`).join('');
    if (skillsLang) skillsLang.innerHTML = `<span class="skill-tag">${t.skills_language}</span>`;
    if (skillsCert) skillsCert.innerHTML = `<span class="skill-tag accent">${t.skills_cert}</span>`;
  }

  function updateInterests(lang) {
    const t = i18n[lang];
    for (let i = 1; i <= 5; i++) {
      const el = document.querySelector(`[data-i18n="interest_${i}"]`);
      if (el) el.textContent = t[`interest_${i}`];
    }
  }

  langToggle.addEventListener('click', () => {
    const newLang = currentLang === 'zh' ? 'en' : 'zh';
    switchLanguage(newLang);
  });

  // === Scroll event handler (debounced) ===
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateNavbar();
        updateActiveNav();
        updateBackToTop();
        ticking = false;
      });
      ticking = true;
    }
  });

  // === Initial state ===
  updateNavbar();
  updateBackToTop();
  switchLanguage('zh');
});
