// User program functionality

import { getPoseById } from './yoga-library.js';

// Local storage key for user program
const PROGRAM_STORAGE_KEY = 'yoguide_user_program';

/**
 * Save the user's program to local storage
 * @param {Object} program - The program to save
 */
export function saveUserProgram(program) {
  localStorage.setItem(PROGRAM_STORAGE_KEY, JSON.stringify(program));
  
  // Display the program immediately
  displayUserProgram();
}

/**
 * Get the user's program from local storage
 * @returns {Object|null} The user's program or null if not found
 */
export function getUserProgram() {
  const programData = localStorage.getItem(PROGRAM_STORAGE_KEY);
  
  if (programData) {
    try {
      return JSON.parse(programData);
    } catch (error) {
      console.error('Error parsing program data:', error);
      return null;
    }
  }
  
  return null;
}

/**
 * Display the user's program in the UI
 */
export function displayUserProgram() {
  const programContainer = document.getElementById('program-container');
  
  if (programContainer) {
    const program = getUserProgram();
    
    if (program) {
      // Format created date
      const createdDate = new Date(program.created);
      const formattedDate = createdDate.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
      });
      
      // Create program HTML
      programContainer.innerHTML = `
        <div class="program-header">
          <h3>${program.title}</h3>
          <p>${program.description}</p>
          <p><strong>Created:</strong> ${formattedDate}</p>
          <p><strong>Duration:</strong> ${program.duration}</p>
        </div>
        
        <div class="program-sections">
          <div class="program-section">
            <h4>Warm-Up (${program.warmup.length} poses)</h4>
            <div class="program-poses warmup-poses">
              ${renderProgramPoses(program.warmup)}
            </div>
          </div>
          
          <div class="program-section">
            <h4>Main Practice (${program.main.length} poses)</h4>
            <div class="program-poses main-poses">
              ${renderProgramPoses(program.main)}
            </div>
          </div>
          
          <div class="program-section">
            <h4>Cool Down (${program.cooldown.length} poses)</h4>
            <div class="program-poses cooldown-poses">
              ${renderProgramPoses(program.cooldown)}
            </div>
          </div>
        </div>
        
        <div class="program-actions">
          <button id="reset-program" class="btn btn-secondary">Reset Program</button>
          <a href="#assessment" class="btn btn-primary">Take Assessment Again</a>
        </div>
      `;
      
      // Add event listener to reset program button
      const resetButton = document.getElementById('reset-program');
      if (resetButton) {
        resetButton.addEventListener('click', resetUserProgram);
      }
      
      // Add pose click events
      const poseElements = programContainer.querySelectorAll('.program-pose');
      poseElements.forEach(element => {
        element.addEventListener('click', () => {
          const poseId = parseInt(element.dataset.id);
          showPoseDetails(poseId);
        });
      });
    } else {
      // Show empty state
      programContainer.innerHTML = `
        <div class="program-empty">
          <p>You haven't created a personalized program yet.</p>
          <a href="#assessment" class="btn btn-primary">Take the Assessment</a>
        </div>
      `;
    }
  }
}

/**
 * Render program poses HTML
 * @param {Array} poses - Array of pose objects
 * @returns {string} HTML for the poses
 */
function renderProgramPoses(poses) {
  if (!poses || poses.length === 0) {
    return '<p>No poses in this section.</p>';
  }
  
  return poses.map(pose => `
    <div class="program-pose" data-id="${pose.id}">
      <img src="${pose.image}" alt="${pose.name}" class="program-pose-image">
      <div class="program-pose-content">
        <h5>${pose.name}</h5>
        <p><em>${pose.sanskritName}</em></p>
        <p>${pose.description}</p>
        <p><strong>Duration:</strong> ${pose.duration}</p>
        <p><strong>Note:</strong> ${pose.notes}</p>
      </div>
    </div>
  `).join('');
}

/**
 * Reset the user's program
 */
function resetUserProgram() {
  if (confirm('Are you sure you want to reset your program? This cannot be undone.')) {
    localStorage.removeItem(PROGRAM_STORAGE_KEY);
    displayUserProgram();
  }
}

/**
 * Show pose details in the modal
 * @param {number} poseId - The ID of the pose to show
 */
function showPoseDetails(poseId) {
  const pose = getPoseById(poseId);
  
  if (pose) {
    const modal = document.getElementById('pose-modal');
    const detailsContainer = document.getElementById('pose-details-container');
    
    if (modal && detailsContainer) {
      // Create details content
      detailsContainer.innerHTML = `
        <div class="pose-details">
          <div class="pose-details-image">
            <img src="${pose.image}" alt="${pose.name}">
          </div>
          <div class="pose-details-content">
            <h3>${pose.name}</h3>
            <p><em>${pose.sanskritName}</em></p>
            <p>${pose.description}</p>
            
            <div class="pose-benefits">
              <h4>Benefits</h4>
              <ul>
                ${pose.benefits.map(benefit => `<li>${benefit}</li>`).join('')}
              </ul>
            </div>
            
            <div class="pose-instructions">
              <h4>How to Practice</h4>
              <ol>
                ${pose.instructions.map(instruction => `<li>${instruction}</li>`).join('')}
              </ol>
            </div>
          </div>
        </div>
      `;
      
      // Show the modal
      modal.style.display = 'block';
    }
  }
}