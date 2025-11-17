// Main application file
import { initializeNavigation } from './navigation.js';
import { displayDailyQuote } from './quotes.js';
import { loadYogaPoses, setupFilters } from './yoga-library.js';
import { setupAssessment } from './assessment.js';
import { displayUserProgram } from './user-program.js';

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
  // Initialize navigation
  initializeNavigation();
  
  // Display daily quote
  displayDailyQuote();
  
  // Load yoga poses
  loadYogaPoses();
  
  // Setup filters for yoga library
  setupFilters();
  
  // Setup assessment form
  setupAssessment();
  
  // Display user program if exists
  displayUserProgram();
  
  // Setup scroll animations
  setupScrollAnimations();
  
  // Setup modal functionality
  setupModal();
});

// Setup scroll animations
function setupScrollAnimations() {
  const sections = document.querySelectorAll('section');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1
  });
  
  sections.forEach(section => {
    observer.observe(section);
  });
}

// Setup modal functionality
function setupModal() {
  const modal = document.getElementById('pose-modal');
  const closeModal = document.querySelector('.close-modal');
  
  if (modal && closeModal) {
    // Close modal when clicking the close button
    closeModal.addEventListener('click', () => {
      modal.style.display = 'none';
    });
    
    // Close modal when clicking outside the content
    window.addEventListener('click', (event) => {
      if (event.target === modal) {
        modal.style.display = 'none';
      }
    });
  }
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
      
      // Update active navigation link
      document.querySelectorAll('.menu li').forEach(item => {
        item.classList.remove('active');
      });
      
      this.closest('li').classList.add('active');
      
      // Close mobile menu if open
      document.querySelector('.menu').classList.remove('show');
    }
  });
});