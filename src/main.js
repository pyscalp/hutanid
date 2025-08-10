import './style.css'

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
  // Mobile menu toggle
  const mobileMenuButton = document.querySelector('button.md\\:hidden');
  const mobileMenu = document.createElement('div');
  mobileMenu.className = 'md:hidden bg-white shadow-lg absolute top-full left-0 right-0 z-40 hidden';
  mobileMenu.innerHTML = `
    <div class="px-4 py-6 space-y-4">
      <a href="#beranda" class="block text-gray-700 hover:text-forest-600 font-medium transition-colors">Beranda</a>
      <a href="#tentang" class="block text-gray-700 hover:text-forest-600 font-medium transition-colors">Tentang</a>
      <a href="#layanan" class="block text-gray-700 hover:text-forest-600 font-medium transition-colors">Layanan</a>
      <a href="#kontak" class="block text-gray-700 hover:text-forest-600 font-medium transition-colors">Kontak</a>
    </div>
  `;
  
  if (mobileMenuButton) {
    mobileMenuButton.parentNode.appendChild(mobileMenu);
    
    mobileMenuButton.addEventListener('click', function() {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // Smooth scrolling for all anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offsetTop = target.offsetTop - 80; // Account for fixed navbar
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
        
        // Close mobile menu if open
        mobileMenu.classList.add('hidden');
      }
    });
  });

  // Navbar background on scroll
  const navbar = document.querySelector('nav');
  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      navbar.classList.add('bg-white/95', 'backdrop-blur-sm');
    } else {
      navbar.classList.remove('bg-white/95', 'backdrop-blur-sm');
    }
  });

  // Form submission
  const contactForm = document.querySelector('form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form data
      const formData = new FormData(this);
      const data = Object.fromEntries(formData);
      
      // Simple validation
      if (!data.name || !data.email || !data.message) {
        alert('Mohon lengkapi semua field yang diperlukan.');
        return;
      }
      
      // Simulate form submission
      const submitButton = this.querySelector('button[type="submit"]');
      const originalText = submitButton.textContent;
      submitButton.textContent = 'Mengirim...';
      submitButton.disabled = true;
      
      setTimeout(() => {
        alert('Terima kasih! Pesan Anda telah terkirim. Kami akan segera menghubungi Anda.');
        this.reset();
        submitButton.textContent = originalText;
        submitButton.disabled = false;
      }, 2000);
    });
  }

  // Newsletter subscription
  const newsletterForm = document.querySelector('footer form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const email = this.querySelector('input[type="email"]').value;
      
      if (!email) {
        alert('Mohon masukkan alamat email yang valid.');
        return;
      }
      
      alert('Terima kasih! Anda telah berlangganan newsletter kami.');
      this.reset();
    });
  }

  // Animate cards on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observe all cards
  document.querySelectorAll('.card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
  });

  // Counter animation for statistics
  const counters = document.querySelectorAll('.text-3xl.font-bold.text-forest-600');
  const counterObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseInt(counter.textContent.replace(/[^\d]/g, ''));
        const increment = target / 100;
        let current = 0;
        
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          
          if (counter.textContent.includes('M+')) {
            counter.textContent = (current / 1000000).toFixed(1) + 'M+';
          } else if (counter.textContent.includes('K+')) {
            counter.textContent = Math.floor(current / 1000) + 'K+';
          } else {
            counter.textContent = Math.floor(current) + '+';
          }
        }, 20);
        
        counterObserver.unobserve(counter);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => {
    counterObserver.observe(counter);
  });
});
