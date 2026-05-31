// ========================
// EMAILJS CONFIGURATION
// ========================
// IMPORTANT: Ganti dengan kredensial EmailJS Anda setelah registrasi!
// Cara mendapatkannya ada di bagian bawah file ini

const EMAILJS_CONFIG = {
  PUBLIC_KEY: 'YOUR_PUBLIC_KEY',     // Ganti dengan Public Key dari EmailJS
  SERVICE_ID: 'service_xxxxxxx',     // Ganti dengan Service ID
  TEMPLATE_ID: 'template_xxxxxxx'    // Ganti dengan Template ID
};

// ========================
// PORTFOLIO DATA
// ========================
const projectsData = [
  {
    title: "Nebula Design System",
    desc: "Modular component library built with React & Storybook. Used by 15+ internal teams.",
    tech: ["React", "Storybook", "CSS-in-JS"],
    icon: "🎨"
  },
  {
    title: "Flowboard Analytics",
    desc: "Interactive dashboard for real-time metrics, featuring custom charts and dark mode.",
    tech: ["Vue 3", "D3.js", "Tailwind"],
    icon: "📊"
  },
  {
    title: "Heritage Hotel",
    desc: "Elegant booking experience with seamless API integration and micro-interactions.",
    tech: ["Next.js", "Framer Motion", "Node"],
    icon: "🏨"
  }
];

const skillsList = [
  "JavaScript (ES2024+)", "TypeScript", "React / Next.js", "Vue.js", 
  "Tailwind CSS", "Node.js", "Figma", "Git & CI/CD", 
  "Responsive Design", "Web Performance"
];

// ========================
// RENDER FUNCTIONS
// ========================
function renderProjects() {
  const projectsGrid = document.getElementById('projectsGrid');
  if (!projectsGrid) return;
  
  projectsGrid.innerHTML = projectsData.map(project => `
    <div class="project-card">
      <div class="project-img">${project.icon}</div>
      <div class="project-info">
        <h3>${project.title}</h3>
        <p>${project.desc}</p>
        <div>
          ${project.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

function renderSkills() {
  const skillsContainer = document.getElementById('skillsList');
  if (!skillsContainer) return;
  
  skillsContainer.innerHTML = skillsList.map(skill => 
    `<div class="skill-badge">${skill}</div>`
  ).join('');
}

// ========================
// EMAILJS INITIALIZATION
// ========================
function initEmailJS() {
  if (EMAILJS_CONFIG.PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
    emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
    return true;
  }
  return false;
}

// ========================
// CONTACT FORM HANDLER (dengan EmailJS)
// ========================
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');
  const submitBtn = document.getElementById('submitBtn');
  
  if (!contactForm) return;
  
  // Cek apakah EmailJS sudah dikonfigurasi
  const isEmailJSConfigured = initEmailJS();
  
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Validasi form
    if (!name || !email || !message) {
      showFeedback('❌ Please fill all fields before sending.', 'error');
      return;
    }
    
    if (!email.includes('@') || !email.includes('.')) {
      showFeedback('❌ Please enter a valid email address.', 'error');
      return;
    }
    
    // Tampilkan loading state
    const originalButtonText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner"></span>Sending...';
    
    try {
      if (isEmailJSConfigured) {
        // Kirim email menggunakan EmailJS
        const templateParams = {
          from_name: name,
          from_email: email,
          message: message,
          to_name: 'Jay Anjay',
          reply_to: email
        };
        
        const response = await emailjs.send(
          EMAILJS_CONFIG.SERVICE_ID,
          EMAILJS_CONFIG.TEMPLATE_ID,
          templateParams
        );
        
        if (response.status === 200) {
          showFeedback(`✨ Thanks ${name}! Your message has been sent successfully. I'll reply within 24 hours.`, 'success');
          contactForm.reset();
        } else {
          throw new Error('Failed to send');
        }
      } else {
        // Mode demo: simulasi pengiriman (untuk testing sebelum setup EmailJS)
        console.log('Demo mode: Email would be sent to your inbox');
        await new Promise(resolve => setTimeout(resolve, 1000));
        showFeedback(`✨ Demo mode: Thanks ${name}! Your message would be sent to my email. (Configure EmailJS to enable real sending)`, 'success');
        contactForm.reset();
      }
      
    } catch (error) {
      console.error('Email sending failed:', error);
      showFeedback('❌ Failed to send message. Please try again or contact me directly via WhatsApp.', 'error');
    } finally {
      // Reset button state
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalButtonText;
      
      // Auto hide feedback setelah 5 detik
      setTimeout(() => {
        if (formFeedback.innerHTML !== '') {
          formFeedback.innerHTML = '';
          formFeedback.className = 'form-message';
        }
      }, 5000);
    }
  });
  
  function showFeedback(message, type) {
    formFeedback.innerHTML = message;
    formFeedback.className = `form-message ${type}`;
  }
}

// ========================
// SMOOTH SCROLL NAVIGATION
// ========================
function initSmoothScroll() {
  const links = document.querySelectorAll('.nav-links a, .btn-primary[href="#projects"], .btn-outline[href="#contact"]');
  
  links.forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const hash = this.getAttribute('href');
      if (hash && hash.startsWith('#')) {
        e.preventDefault();
        const targetId = hash.substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
          history.pushState(null, null, hash);
        }
      }
    });
  });
}

// ========================
// ACTIVE NAV LINK ON SCROLL
// ========================
function initActiveNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  
  function updateActiveLink() {
    let current = '';
    const scrollPos = window.scrollY + 150;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.style.color = '';
      link.style.fontWeight = '500';
      const href = link.getAttribute('href').substring(1);
      if (href === current) {
        link.style.color = '#3b82f6';
        link.style.fontWeight = '600';
      }
    });
  }
  
  window.addEventListener('scroll', updateActiveLink);
  window.addEventListener('load', updateActiveLink);
}

// ========================
// AVATAR INTERACTION (TOAST MESSAGE)
// ========================
function initAvatarInteraction() {
  const avatar = document.querySelector('.avatar-placeholder');
  if (!avatar) return;
  
  avatar.addEventListener('click', () => {
    const toastMsg = document.createElement('div');
    toastMsg.innerText = '✨ "Design is intelligence made visible"';
    toastMsg.style.position = 'fixed';
    toastMsg.style.bottom = '30px';
    toastMsg.style.left = '50%';
    toastMsg.style.transform = 'translateX(-50%)';
    toastMsg.style.backgroundColor = '#1e293b';
    toastMsg.style.color = 'white';
    toastMsg.style.padding = '8px 20px';
    toastMsg.style.borderRadius = '40px';
    toastMsg.style.fontSize = '0.8rem';
    toastMsg.style.zIndex = '1000';
    toastMsg.style.fontWeight = '500';
    toastMsg.style.backdropFilter = 'blur(8px)';
    toastMsg.style.opacity = '0';
    toastMsg.style.transition = 'opacity 0.2s';
    toastMsg.style.pointerEvents = 'none';
    
    document.body.appendChild(toastMsg);
    setTimeout(() => { toastMsg.style.opacity = '1'; }, 10);
    setTimeout(() => {
      toastMsg.style.opacity = '0';
      setTimeout(() => toastMsg.remove(), 300);
    }, 2000);
  });
}

// ========================
// UPDATE FOOTER YEAR
// ========================
function updateFooterYear() {
  const footerParagraph = document.querySelector('footer p');
  if (footerParagraph) {
    const year = new Date().getFullYear();
    footerParagraph.innerHTML = `<i class="far fa-copyright"></i> ${year} Jay Anjay — Designed with <i class="fas fa-heart"></i> & purpose`;
  }
}

// ========================
// INITIALIZE ALL
// ========================
function init() {
  renderProjects();
  renderSkills();
  initContactForm();
  initSmoothScroll();
  initActiveNavHighlight();
  initAvatarInteraction();
  updateFooterYear();
}

// Run when DOM is fully loaded
document.addEventListener('DOMContentLoaded', init);