// Main JavaScript file
(function() {
  'use strict';

  // Mobile nav toggle
  const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
  const navmenu = document.querySelector('#navmenu');
  
  if (mobileNavToggle) {
    mobileNavToggle.addEventListener('click', function(e) {
      e.preventDefault();
      navmenu.classList.toggle('mobile-nav-active');
      this.classList.toggle('bi-list');
      this.classList.toggle('bi-x');
    });
  }

  // Close mobile menu when clicking on a link
  document.querySelectorAll('#navmenu a').forEach(navLink => {
    navLink.addEventListener('click', () => {
      if (navmenu.classList.contains('mobile-nav-active')) {
        navmenu.classList.remove('mobile-nav-active');
        if (mobileNavToggle) {
          mobileNavToggle.classList.toggle('bi-list');
          mobileNavToggle.classList.toggle('bi-x');
        }
      }
    });
  });

  // Scroll top button
  const scrollTop = document.querySelector('#scroll-top');
  if (scrollTop) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 100) {
        scrollTop.classList.add('active');
      } else {
        scrollTop.classList.remove('active');
      }
    });
  }

  // Theme toggle
  const themeToggle = document.getElementById('theme-toggle');
  const themeToggleIcon = document.getElementById('theme-toggle-icon');
  
  if (themeToggle) {
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    if (currentTheme === 'dark' && themeToggleIcon) {
      themeToggleIcon.classList.remove('bi-moon');
      themeToggleIcon.classList.add('bi-sun');
    }
    
    themeToggle.addEventListener('click', function() {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      
      if (themeToggleIcon) {
        if (newTheme === 'dark') {
          themeToggleIcon.classList.remove('bi-moon');
          themeToggleIcon.classList.add('bi-sun');
        } else {
          themeToggleIcon.classList.remove('bi-sun');
          themeToggleIcon.classList.add('bi-moon');
        }
      }
    });
  }

  // Initialize GLightbox
  if (typeof GLightbox !== 'undefined') {
    GLightbox({
      selector: '.glightbox'
    });
  }

  // Initialize Isotope for portfolio
  if (typeof Isotope !== 'undefined') {
    const portfolioContainer = document.querySelector('.isotope-container');
    if (portfolioContainer) {
      const iso = new Isotope(portfolioContainer, {
        itemSelector: '.portfolio-item',
        layoutMode: 'masonry'
      });

      const filters = document.querySelectorAll('.portfolio-filters li');
      filters.forEach(filter => {
        filter.addEventListener('click', function(e) {
          e.preventDefault();
          filters.forEach(f => f.classList.remove('filter-active'));
          this.classList.add('filter-active');
          
          const filterValue = this.getAttribute('data-filter');
          iso.arrange({ filter: filterValue });
        });
      });
    }
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#' || href === '') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Header scroll effect
  const header = document.getElementById('header');
  if (header) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 100) {
        header.classList.add('header-scrolled');
      } else {
        header.classList.remove('header-scrolled');
      }
    });
  }

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('#navmenu a[href^="#"]');
  
  function setActiveNavLink() {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', setActiveNavLink);
  setActiveNavLink();

  // Preloader
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', function() {
      preloader.style.display = 'none';
    });
  }

})();

/**
 * Chatbot Widget Functionality
 */
(function() {
  'use strict';

  const chatbotToggle = document.getElementById('chatbot-toggle');
  const chatbotContainer = document.getElementById('chatbot-container');
  const chatbotClose = document.getElementById('chatbot-close');
  const chatbotInput = document.getElementById('chatbot-input');
  const chatbotSend = document.getElementById('chatbot-send');
  const chatbotMessages = document.getElementById('chatbot-messages');
  const chatbotBadge = document.querySelector('.chatbot-badge');

  if (!chatbotToggle || !chatbotContainer) return;

  // Toggle chatbot
  chatbotToggle.addEventListener('click', function() {
    chatbotContainer.classList.add('active');
    chatbotInput.focus();
    if (chatbotBadge) {
      chatbotBadge.style.display = 'none';
    }
  });

  // Close chatbot
  if (chatbotClose) {
    chatbotClose.addEventListener('click', function() {
      chatbotContainer.classList.remove('active');
    });
  }

  // Send message function
  function sendMessage() {
    const message = chatbotInput.value.trim();
    if (!message) return;

    // Add user message
    addMessage(message, 'user');
    chatbotInput.value = '';

    // Show typing indicator
    showTypingIndicator();

    // Simulate bot response (replace with actual API call later)
    setTimeout(function() {
      hideTypingIndicator();
      const botResponse = getBotResponse(message);
      addMessage(botResponse, 'bot');
    }, 1500);
  }

  // Add message to chat
  function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `chatbot-message ${sender === 'user' ? 'user-message' : 'bot-message'}`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.innerHTML = sender === 'user' ? '<i class="bi bi-person-fill"></i>' : '<i class="bi bi-robot"></i>';
    
    const content = document.createElement('div');
    content.className = 'message-content';
    content.innerHTML = `<p>${text}</p>`;
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);
    chatbotMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }

  // Show typing indicator
  function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'chatbot-message bot-message typing-indicator';
    typingDiv.id = 'typing-indicator';
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.innerHTML = '<i class="bi bi-robot"></i>';
    
    const content = document.createElement('div');
    content.className = 'message-content';
    content.innerHTML = '<div class="chatbot-typing"><span></span><span></span><span></span></div>';
    
    typingDiv.appendChild(avatar);
    typingDiv.appendChild(content);
    chatbotMessages.appendChild(typingDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }

  // Hide typing indicator
  function hideTypingIndicator() {
    const indicator = document.getElementById('typing-indicator');
    if (indicator) {
      indicator.remove();
    }
  }

  // Get bot response (simple rule-based for now, replace with AI later)
  function getBotResponse(message) {
    message = message.toLowerCase();
    
    if (message.includes('bonjour') || message.includes('salut') || message.includes('hello')) {
      return 'Bonjour ! Comment puis-je vous aider aujourd\'hui ? 😊';
    }
    
    if (message.includes('service') || message.includes('offre')) {
      return 'Nous proposons plusieurs services : production audiovisuelle, design graphique, marketing digital, formation professionnelle et bien plus. Quelle est votre besoin ?';
    }
    
    if (message.includes('prix') || message.includes('tarif') || message.includes('coût')) {
      return 'Nos tarifs varient selon vos besoins spécifiques. Je vous invite à nous contacter via le formulaire de contact pour obtenir un devis personnalisé. 💼';
    }
    
    if (message.includes('contact') || message.includes('téléphone') || message.includes('email')) {
      return 'Vous pouvez nous contacter par email à info@shinecreat.com ou par téléphone au +257 68 550 550. Nous sommes également disponibles sur nos réseaux sociaux ! 📧';
    }
    
    if (message.includes('horaire') || message.includes('ouverture')) {
      return 'Nous sommes ouverts du lundi au vendredi de 8h à 17h. N\'hésitez pas à prendre rendez-vous ! 🕐';
    }
    
    if (message.includes('portfolio') || message.includes('projet') || message.includes('réalisation')) {
      return 'Découvrez nos réalisations dans la section Portfolio ci-dessus. Nous avons travaillé sur de nombreux projets passionnants ! 🎨';
    }
    
    if (message.includes('merci')) {
      return 'Avec plaisir ! N\'hésitez pas si vous avez d\'autres questions. 😊';
    }
    
    if (message.includes('au revoir') || message.includes('bye')) {
      return 'Au revoir ! À bientôt et n\'oubliez pas que notre équipe est toujours à votre disposition. 👋';
    }
    
    // Default response
    return 'Merci pour votre message ! Pour une réponse plus détaillée, je vous invite à remplir notre formulaire de contact ou à nous appeler directement. Notre équipe sera ravie de vous aider ! 🌟';
  }

  // Event listeners
  if (chatbotSend) {
    chatbotSend.addEventListener('click', sendMessage);
  }

  if (chatbotInput) {
    chatbotInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        sendMessage();
      }
    });
  }

  // Close chatbot when clicking outside
  document.addEventListener('click', function(e) {
    if (chatbotContainer.classList.contains('active') && 
        !chatbotContainer.contains(e.target) && 
        !chatbotToggle.contains(e.target)) {
      chatbotContainer.classList.remove('active');
    }
  });

})();
