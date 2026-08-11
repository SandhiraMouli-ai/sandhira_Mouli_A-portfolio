/* =============================================
   PORTFOLIO JAVASCRIPT
   ============================================= */

'use strict';

// ——— DOM READY ———
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbar();
  initTyping();
  initScrollReveal();
  initProjectFilter();
  initContactForm();
  initAIAssistant();
  initBackToTop();
  initActiveNavLinks();
});

/* ================================================
   THEME TOGGLE (Dark / Light)
================================================ */
function initTheme() {
  const toggle = document.getElementById('themeToggle');
  const icon = document.getElementById('themeIcon');
  const root = document.documentElement;

  const saved = localStorage.getItem('portfolioTheme') || 'dark';
  root.setAttribute('data-theme', saved);
  updateThemeIcon(saved, icon);

  toggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('portfolioTheme', next);
    updateThemeIcon(next, icon);
  });
}

function updateThemeIcon(theme, icon) {
  icon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
}

/* ================================================
   STICKY NAVBAR & MOBILE MENU
================================================ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  // Scroll effect
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close mobile menu on link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
}

/* ================================================
   ACTIVE NAV LINK ON SCROLL
================================================ */
function initActiveNavLinks() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => {
          l.classList.toggle(
            'active',
            l.getAttribute('href') === `#${entry.target.id}`
          );
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => observer.observe(s));
}

/* ================================================
   TYPING ANIMATION
================================================ */
function initTyping() {
  const el = document.getElementById('typingText');
  const phrases = [
    'AI & Data Science Student',
    'Machine Learning Enthusiast',
    'NLP Explorer',
    'Backend Developer',
    'Problem Solver',
  ];

  let phraseIdx = 0;
  let charIdx = 0;
  let deleting = false;
  const speed = { type: 75, del: 40, pause: 2200 };

  function type() {
    const current = phrases[phraseIdx];

    if (!deleting) {
      el.textContent = current.slice(0, ++charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(type, speed.pause);
        return;
      }
      setTimeout(type, speed.type);
    } else {
      el.textContent = current.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        setTimeout(type, 400);
        return;
      }
      setTimeout(type, speed.del);
    }
  }

  type();
}

/* ================================================
   SCROLL REVEAL ANIMATIONS
================================================ */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings for a wave effect
        const siblings = Array.from(entry.target.parentElement.children);
        const idx = siblings.indexOf(entry.target);
        const delay = Math.min(idx * 80, 400);
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  els.forEach(el => observer.observe(el));
}

/* ================================================
   PROJECT FILTER
================================================ */
function initProjectFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      projectCards.forEach(card => {
        const categories = card.dataset.category || '';
        const match = filter === 'all' || categories.includes(filter);

        if (match) {
          card.classList.remove('hidden');
          // Re-trigger reveal animation
          card.classList.remove('visible');
          requestAnimationFrame(() => {
            requestAnimationFrame(() => card.classList.add('visible'));
          });
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

/* ================================================
   CONTACT FORM VALIDATION
================================================ */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  const submitBtn = document.getElementById('submitBtn');

  const fields = {
    name: { el: document.getElementById('contactName'), err: document.getElementById('nameError'), label: 'Full Name' },
    email: { el: document.getElementById('contactEmail'), err: document.getElementById('emailError'), label: 'Email Address' },
    subject: { el: document.getElementById('contactSubject'), err: document.getElementById('subjectError'), label: 'Subject' },
    message: { el: document.getElementById('contactMessage'), err: document.getElementById('messageError'), label: 'Message' },
  };

  // Live validation on blur
  Object.values(fields).forEach(({ el, err, label }) => {
    el.addEventListener('blur', () => validateField(el, err, label));
    el.addEventListener('input', () => {
      if (el.classList.contains('error')) validateField(el, err, label);
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    Object.values(fields).forEach(({ el, err, label }) => {
      if (!validateField(el, err, label)) valid = false;
    });

    if (!valid) return;

    // Simulate send (replace with actual backend / EmailJS)
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';

    setTimeout(() => {
      form.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
      success.classList.add('show');
      setTimeout(() => success.classList.remove('show'), 5000);
    }, 1500);
  });
}

function validateField(el, errEl, label) {
  const value = el.value.trim();
  let error = '';

  if (!value) {
    error = `${label} is required.`;
  } else if (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    error = 'Please enter a valid email address.';
  } else if (el.tagName === 'TEXTAREA' && value.length < 10) {
    error = 'Message must be at least 10 characters.';
  } else if (el.id !== 'contactMessage' && value.length < 2) {
    error = `${label} must be at least 2 characters.`;
  }

  errEl.textContent = error;
  el.classList.toggle('error', !!error);
  return !error;
}

/* ================================================
   AI ASSISTANT CHATBOT
================================================ */
const AI_RESPONSES = {
  skills: `I'm skilled in <b>Python, Java, C, SQL</b> for programming, and <b>Machine Learning, NLP, Data Science</b> in AI. I also work with web technologies like <b>Flask, HTML, CSS, JS</b> and databases like <b>MySQL and MongoDB</b>. 🛠`,
  projects: `I've built several projects including:<br>• <b>AI Research Paper Analyzer</b><br>• <b>Sentiment Analysis of E-Consultation Comments</b><br>• <b>Predictive Maintenance System</b><br>• <b>Waste Segregation Monitoring System</b><br>Check the Projects section for details! 🚀`,
  tech: `My go-to technologies are <b>Python, Scikit-learn, Pandas, NumPy, Flask</b> and tools like <b>Jupyter Notebook, VS Code, Git, Azure ML</b>. I love working with NLP and ML pipelines! ⚙️`,
  internship: `I completed a <b>Backend Development Internship at CodeAlpha</b> where I gained hands-on experience with APIs, backend components, and software development in a professional setting. 💼`,
  education: `I'm pursuing a <b>B.Tech in AI & Data Science</b> at Dhanalakshmi Srinivasan College of Engineering and Technology. My coursework covers ML, Data Analytics, OS, Networks, DBMS, and Statistics. 🎓`,
  contact: `You can reach out via the <b>Contact section</b> on this page, or directly at the email and LinkedIn listed there. I'm always open to new opportunities! 📬`,
  default: `That's a great question! You can explore the portfolio sections for details about skills, projects, experience, and education. Feel free to ask me something specific! 😊`,
};

function initAIAssistant() {
  const toggleBtn = document.getElementById('aiToggleBtn');
  const chatBox = document.getElementById('aiChatBox');
  const closeBtn = document.getElementById('aiCloseBtn');
  const input = document.getElementById('aiInput');
  const sendBtn = document.getElementById('aiSendBtn');
  const messages = document.getElementById('aiChatMessages');
  const quickBtns = document.querySelectorAll('.quick-q');

  // Toggle chat
  toggleBtn.addEventListener('click', () => {
    const isOpen = chatBox.classList.toggle('open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    chatBox.setAttribute('aria-hidden', String(!isOpen));
    if (isOpen) input.focus();
  });

  closeBtn.addEventListener('click', () => {
    chatBox.classList.remove('open');
    toggleBtn.setAttribute('aria-expanded', 'false');
    chatBox.setAttribute('aria-hidden', 'true');
  });

  // Quick question buttons
  quickBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.key;
      const questions = {
        skills: 'What are your skills?',
        projects: 'Tell me about your projects.',
        tech: 'What technologies do you use?',
        internship: 'What internship experience do you have?',
      };
      if (questions[key]) {
        addUserMessage(questions[key]);
        setTimeout(() => addBotMessage(AI_RESPONSES[key] || AI_RESPONSES.default), 600);
      }
    });
  });

  // Send on button click
  sendBtn.addEventListener('click', handleSend);

  // Send on Enter
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') handleSend();
  });

  function handleSend() {
    const text = input.value.trim();
    if (!text) return;
    addUserMessage(text);
    input.value = '';
    setTimeout(() => addBotMessage(generateResponse(text)), 700);
  }
}

function addUserMessage(text) {
  const messages = document.getElementById('aiChatMessages');
  const div = document.createElement('div');
  div.className = 'ai-message user-message';
  div.textContent = text;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

function addBotMessage(html) {
  const messages = document.getElementById('aiChatMessages');
  const div = document.createElement('div');
  div.className = 'ai-message bot-message';
  div.innerHTML = html;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

function generateResponse(text) {
  const lower = text.toLowerCase();
  if (/skill|know|language|python|java/.test(lower)) return AI_RESPONSES.skills;
  if (/project|build|made|work/.test(lower)) return AI_RESPONSES.projects;
  if (/tech|tool|framework|stack/.test(lower)) return AI_RESPONSES.tech;
  if (/intern|experience|work|job|company|codealpha/.test(lower)) return AI_RESPONSES.internship;
  if (/education|study|college|degree|btech/.test(lower)) return AI_RESPONSES.education;
  if (/contact|email|reach|connect|linkedin/.test(lower)) return AI_RESPONSES.contact;
  if (/hi|hello|hey|howdy/.test(lower)) return `Hi there! 👋 I'm Sandhira Mouli's portfolio assistant. Ask me about skills, projects, internships, or education!`;
  return AI_RESPONSES.default;
}

/* ================================================
   BACK TO TOP BUTTON
================================================ */
function initBackToTop() {
  const btn = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
