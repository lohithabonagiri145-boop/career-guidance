/* ============================================
   CAREER GUIDANCE PLATFORM – JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ---- Navbar Scroll Effect ----
  const navbar = document.querySelector('.navbar');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll();

  // ---- Mobile Menu Toggle ----
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });
    navLinks.querySelectorAll('a:not(.btn-primary)').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ---- Active Nav Link ----
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ---- Scroll Reveal Animations ----
  const revealElements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach(el => observer.observe(el));

  // ---- Counter Animation ----
  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.getAttribute('data-count'));
        const suffix = entry.target.getAttribute('data-suffix') || '';
        let current = 0;
        const increment = Math.ceil(target / 60);
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          entry.target.textContent = current.toLocaleString() + suffix;
        }, 25);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => counterObserver.observe(el));

  // ---- Career Quiz Logic ----
  const quizContainer = document.getElementById('quiz-container');
  if (quizContainer) {
    const questions = [
      {
        question: "Which subject do you enjoy the most?",
        options: [
          { text: "Mathematics & Physics", scores: { mpc: 3, commerce: 1 } },
          { text: "Biology & Chemistry", scores: { bipc: 3 } },
          { text: "Social Studies & Economics", scores: { commerce: 2, arts: 1 } },
          { text: "Languages & Literature", scores: { arts: 3 } },
          { text: "Art, Drawing & Design", scores: { design: 3 } }
        ]
      },
      {
        question: "What kind of work excites you?",
        options: [
          { text: "Building & inventing things", scores: { mpc: 3, design: 1 } },
          { text: "Helping and treating people", scores: { bipc: 3 } },
          { text: "Managing money & businesses", scores: { commerce: 3 } },
          { text: "Writing, teaching, or law", scores: { arts: 3 } },
          { text: "Creating visuals & experiences", scores: { design: 3 } }
        ]
      },
      {
        question: "Where do you see yourself working?",
        options: [
          { text: "Tech company or lab", scores: { mpc: 3 } },
          { text: "Hospital or research center", scores: { bipc: 3 } },
          { text: "Corporate office or bank", scores: { commerce: 3 } },
          { text: "Government, media, or NGO", scores: { arts: 3 } },
          { text: "Studio or creative agency", scores: { design: 3 } }
        ]
      },
      {
        question: "Which activity do you enjoy in free time?",
        options: [
          { text: "Solving puzzles & coding", scores: { mpc: 3 } },
          { text: "Reading about health & nature", scores: { bipc: 3 } },
          { text: "Tracking markets & investing", scores: { commerce: 3 } },
          { text: "Reading novels & debating", scores: { arts: 3 } },
          { text: "Designing, photography, or video editing", scores: { design: 3 } }
        ]
      },
      {
        question: "What skill do you want to develop?",
        options: [
          { text: "Technical & analytical skills", scores: { mpc: 2, commerce: 1 } },
          { text: "Medical & research skills", scores: { bipc: 3 } },
          { text: "Financial & management skills", scores: { commerce: 3 } },
          { text: "Communication & leadership", scores: { arts: 2, commerce: 1 } },
          { text: "Creative & design skills", scores: { design: 3 } }
        ]
      }
    ];

    let currentQ = 0;
    let answers = {};

    const streamInfo = {
      mpc: { name: "MPC (Maths, Physics, Chemistry)", desc: "Engineering, NDA, IT, Data Science, Merchant Navy, and more!", link: "career-after-intermediate.html" },
      bipc: { name: "BiPC (Biology, Physics, Chemistry)", desc: "MBBS, BDS, Pharmacy, Nursing, Biotechnology, and more!", link: "career-after-intermediate.html" },
      commerce: { name: "Commerce (CEC / MEC)", desc: "CA, CMA, MBA, Banking, B.Com, BBA, and more!", link: "career-after-intermediate.html" },
      arts: { name: "Arts & Humanities", desc: "Law, Journalism, Civil Services, Teaching, Psychology, and more!", link: "career-after-intermediate.html" },
      design: { name: "Design & Creative Careers", desc: "UI/UX Design, Animation, Fashion Design, Film Making, and more!", link: "career-after-intermediate.html" }
    };

    function renderQuiz() {
      const q = questions[currentQ];
      const dots = questions.map((_, i) => {
        let cls = 'dot';
        if (i < currentQ) cls += ' done';
        if (i === currentQ) cls += ' active';
        return `<div class="${cls}"></div>`;
      }).join('');

      quizContainer.innerHTML = `
        <div class="quiz-card card">
          <div class="quiz-progress">${dots}</div>
          <p style="color:var(--text-light);font-size:0.85rem;margin-bottom:8px;">Question ${currentQ + 1} of ${questions.length}</p>
          <h3 class="quiz-question">${q.question}</h3>
          <div class="quiz-options">
            ${q.options.map((opt, i) => `
              <div class="quiz-option" data-index="${i}">${opt.text}</div>
            `).join('')}
          </div>
          <div class="quiz-nav">
            ${currentQ > 0 ? '<button class="btn btn-secondary btn-sm" id="quiz-prev">← Back</button>' : '<div></div>'}
            <button class="btn btn-primary btn-sm" id="quiz-next" disabled>Next →</button>
          </div>
        </div>
      `;

      // Option select
      quizContainer.querySelectorAll('.quiz-option').forEach(opt => {
        opt.addEventListener('click', () => {
          quizContainer.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));
          opt.classList.add('selected');
          document.getElementById('quiz-next').disabled = false;
          answers[currentQ] = parseInt(opt.getAttribute('data-index'));
        });
      });

      // Restore selection
      if (answers[currentQ] !== undefined) {
        const sel = quizContainer.querySelectorAll('.quiz-option')[answers[currentQ]];
        if (sel) { sel.classList.add('selected'); document.getElementById('quiz-next').disabled = false; }
      }

      // Nav
      const nextBtn = document.getElementById('quiz-next');
      nextBtn.addEventListener('click', () => {
        if (answers[currentQ] === undefined) return;
        if (currentQ < questions.length - 1) {
          currentQ++;
          renderQuiz();
        } else {
          showResult();
        }
      });

      const prevBtn = document.getElementById('quiz-prev');
      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          currentQ--;
          renderQuiz();
        });
      }
    }

    function showResult() {
      const scores = { mpc: 0, bipc: 0, commerce: 0, arts: 0, design: 0 };
      Object.keys(answers).forEach(qIndex => {
        const optIndex = answers[qIndex];
        const optScores = questions[qIndex].options[optIndex].scores;
        Object.keys(optScores).forEach(key => {
          scores[key] = (scores[key] || 0) + optScores[key];
        });
      });

      const topStream = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);
      const info = streamInfo[topStream];

      quizContainer.innerHTML = `
        <div class="quiz-card card" style="text-align:center;">
          <div style="font-size:3rem;margin-bottom:16px;">🎯</div>
          <h2>Your Recommended Stream</h2>
          <div class="result-stream" style="display:inline-block;padding:12px 32px;background:linear-gradient(135deg,var(--accent),var(--accent-light));color:#fff;border-radius:50px;font-size:1.2rem;font-weight:700;margin:16px 0;">${info.name}</div>
          <p style="margin-bottom:28px;max-width:400px;margin-left:auto;margin-right:auto;">${info.desc}</p>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
            <a href="${info.link}" class="btn btn-primary">Explore This Stream →</a>
            <button class="btn btn-secondary" onclick="location.reload()">Retake Quiz</button>
          </div>
        </div>
      `;
    }

    renderQuiz();
  }

  // ---- Contact Form Handling ----
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(contactForm);
      const name = formData.get('name');
      const message = formData.get('message');

      // Show success
      const btn = contactForm.querySelector('button[type="submit"]');
      btn.textContent = '✓ Message Sent!';
      btn.style.background = '#25d366';
      setTimeout(() => {
        btn.textContent = 'Send Message';
        btn.style.background = '';
        contactForm.reset();
      }, 3000);
    });
  }

  // ---- Smooth Scroll for Anchor Links ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
