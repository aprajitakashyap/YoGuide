// Navigation functionality

/**
 * Initialize mobile navigation and scroll behavior
 */
export function initializeNavigation() {
  const menuToggle = document.getElementById('menu-toggle');
  const menu = document.querySelector('.menu');
  
  // Toggle mobile menu
  menuToggle.addEventListener('click', () => {
    menu.classList.toggle('show');
    menuToggle.classList.toggle('active');
  });
  
  // Close menu when clicking outside
  document.addEventListener('click', (event) => {
    if (!event.target.closest('#main-nav') && menu.classList.contains('show')) {
      menu.classList.remove('show');
      menuToggle.classList.remove('active');
    }
  });
  
  // Update active navigation based on scroll position
  window.addEventListener('scroll', updateActiveNavigation);
}

/**
 * Update active navigation based on scroll position
 */
function updateActiveNavigation() {
  const scrollPosition = window.scrollY;
  
  // Get all sections
  const sections = document.querySelectorAll('section');
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');
    
    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      // Remove active class from all menu items
      document.querySelectorAll('.menu li').forEach(item => {
        item.classList.remove('active');
      });
      
      // Add active class to current menu item
      const activeItem = document.querySelector(`.menu li a[href="#${sectionId}"]`);
      if (activeItem) {
        activeItem.closest('li').classList.add('active');
      }
    }
  });
}