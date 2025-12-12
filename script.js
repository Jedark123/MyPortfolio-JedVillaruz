(function(){
  // Helpers
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));

  // Mobile menu
  const menuToggle = $('#menuToggle');
  const mobileSidebar = $('#mobileSidebar');
  if(menuToggle){
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const shown = mobileSidebar.style.display === 'block';
      mobileSidebar.style.display = shown ? 'none' : 'block';
    });
    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if(!mobileSidebar.contains(e.target) && !menuToggle.contains(e.target)){
        mobileSidebar.style.display = 'none';
      }
    });
  }

  // Reveal on scroll
  const reveals = $$('.reveal');
  const obs = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {threshold:0.12});
  reveals.forEach(r => obs.observe(r));

  // Skill bars animation when skills visible
  const skillBars = $$('.skill-progress-bar');
  const skillsSection = $('#skills');
  if(skillsSection){
    const sk = new IntersectionObserver((entries, observer) => {
      if(entries[0].isIntersecting){
        skillBars.forEach(bar => {
          const p = bar.getAttribute('data-progress') || '0%';
          bar.style.width = p;
        });
        observer.disconnect();
      }
    }, {threshold: 0.18});
    sk.observe(skillsSection);
  } else {
    skillBars.forEach(bar => bar.style.width = bar.getAttribute('data-progress') || '0%');
  }

  // Back to top
  const backTop = $('#backTop');
  window.addEventListener('scroll', () => {
    if(window.scrollY > 400) backTop.classList.add('show');
    else backTop.classList.remove('show');
  });
  backTop.addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));

  // Contact form mock
  const contactForm = $('#contactForm');
  const sendBtn = $('#sendBtn');
  const formStatus = $('#formStatus');
  if(contactForm && sendBtn){
    sendBtn.addEventListener('click', (ev) => {
      ev.preventDefault();
      const name = $('#name').value.trim();
      const email = $('#email').value.trim();
      const msg = $('#message').value.trim();
      if(!name || !email || !msg){
        formStatus.style.display = 'block';
        formStatus.style.color = '#ff7b7b';
        formStatus.textContent = 'Please fill all fields.';
        return;
      }
      sendBtn.disabled = true;
      sendBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      setTimeout(() => {
        sendBtn.disabled = false;
        sendBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
        formStatus.style.display = 'block';
        formStatus.style.color = '#9ff6c5';
        formStatus.textContent = 'Thanks — message sent (demo).';
        contactForm.reset();
      }, 900);
    });
  }

  // Smooth anchor scrolling
  $$('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const href = a.getAttribute('href');
      if(href && href.length>1){
        const el = document.querySelector(href);
        if(el) { e.preventDefault(); el.scrollIntoView({behavior:'smooth', block:'start'}); }
      }
      if(window.innerWidth < 860) mobileSidebar.style.display = 'none';
    });
  });

  // Keyboard focus outlines only after Tab (accessibility nicety)
  function onFirstTab(e){
    if(e.key === 'Tab'){ 
      document.documentElement.classList.add('show-focus'); 
      window.removeEventListener('keydown', onFirstTab); 
    }
  }
  window.addEventListener('keydown', onFirstTab);
})();
