// Assessment functionality

import { getPosesByHealthFocus, getPosesByDifficulty, getPoseById } from './yoga-library.js';
import { saveUserProgram } from './user-program.js';

/**
 * Set up the assessment form
 */
export function setupAssessment() {
  const assessmentForm = document.getElementById('assessment-form');
  
  if (assessmentForm) {
    assessmentForm.addEventListener('submit', handleAssessmentSubmit);
  }
}

/**
 * Handle the assessment form submission
 * @param {Event} event - The form submission event
 */
function handleAssessmentSubmit(event) {
  event.preventDefault();
  
  // Get form data
  const formData = new FormData(event.target);
  const userData = {
    name: formData.get('name'),
    age: formData.get('age'),
    fitness: formData.get('fitness'),
    concerns: formData.getAll('concerns'),
    goals: formData.getAll('goals'),
    time: formData.get('time')
  };
  
  // Generate program
  const program = generateProgram(userData);
  
  // Save program
  saveUserProgram(program);
  
  // Clear the form
  event.target.reset();
  
  // Scroll to program section
  document.querySelector('#my-program').scrollIntoView({ behavior: 'smooth' });
  
  // Show success message
  showSuccessMessage();
}

/**
 * Generate a personalized yoga program based on user data
 * @param {Object} userData - The user's assessment data
 * @returns {Object} The generated program
 */
function generateProgram(userData) {
  // Define program structure
  const program = {
    user: {
      name: userData.name,
      age: userData.age,
      fitness: userData.fitness
    },
    created: new Date().toISOString(),
    title: `${userData.name}'s Personalized Yoga Program`,
    description: `A custom program designed for your ${userData.age} age group, ${capitalize(userData.fitness)} fitness level, focusing on ${formatConcerns(userData.concerns)}.`,
    duration: getDurationFromTime(userData.time),
    poses: [],
    warmup: [],
    main: [],
    cooldown: []
  };
  
  // Add poses based on health concerns (primary factor)
  let selectedPoses = [];
  
  // Add poses for each health concern
  userData.concerns.forEach(concern => {
    const posesByFocus = getPosesByHealthFocus(concern);
    
    // Filter by fitness level appropriately
    const appropriatePoses = filterPosesByFitness(posesByFocus, userData.fitness);
    
    // Add up to 2 poses for each concern
    const posesForConcern = selectRandomPoses(appropriatePoses, 2);
    selectedPoses = [...selectedPoses, ...posesForConcern];
  });
  
  // If not enough poses, add more based on goals
  if (selectedPoses.length < 6) {
    userData.goals.forEach(goal => {
      // Map goals to health focus areas
      const focusArea = mapGoalToFocus(goal);
      const posesByGoal = getPosesByHealthFocus(focusArea);
      
      // Filter out already selected poses
      const newPoses = posesByGoal.filter(pose => 
        !selectedPoses.some(selected => selected.id === pose.id)
      );
      
      // Add 1 pose for each goal
      const posesForGoal = selectRandomPoses(newPoses, 1);
      selectedPoses = [...selectedPoses, ...posesForGoal];
      
      // Stop if we have enough poses
      if (selectedPoses.length >= 6) return;
    });
  }
  
  // Ensure we have a minimum number of poses (6-8)
  if (selectedPoses.length < 6) {
    // Add beginner-friendly poses to fill the program
    const beginnerPoses = getPosesByDifficulty('beginner').filter(pose => 
      !selectedPoses.some(selected => selected.id === pose.id)
    );
    
    const additionalPoses = selectRandomPoses(beginnerPoses, 6 - selectedPoses.length);
    selectedPoses = [...selectedPoses, ...additionalPoses];
  }
  
  // Organize poses into warmup, main practice, and cooldown
  organizeProgram(program, selectedPoses, userData.time);
  
  return program;
}

/**
 * Organize poses into warmup, main practice, and cooldown
 * @param {Object} program - The program object to organize
 * @param {Array} poses - The selected poses
 * @param {string} timeAvailable - The user's available time
 */
function organizeProgram(program, poses, timeAvailable) {
  // Remove duplicates (just in case)
  const uniquePoses = [...new Map(poses.map(pose => [pose.id, pose])).values()];
  
  // Sort poses by difficulty (beginner first, advanced last)
  const sortedPoses = [...uniquePoses].sort((a, b) => {
    const difficultyOrder = { beginner: 1, intermediate: 2, advanced: 3 };
    return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
  });
  
  // Always start with beginner poses for warmup
  // For short sessions, use 1-2 warmup poses
  // For medium sessions, use 2 warmup poses
  // For long sessions, use 2-3 warmup poses
  const warmupCount = timeAvailable === 'short' ? 1 : (timeAvailable === 'medium' ? 2 : 3);
  
  // Get yoga poses specifically good for warmup
  const warmupPoses = sortedPoses.filter(pose => 
    pose.difficulty === 'beginner' && 
    (pose.healthFocus.includes('flexibility') || pose.id === 4) // Cat-Cow is great for warmup
  ).slice(0, warmupCount);
  
  program.warmup = warmupPoses.map(pose => ({
    ...pose,
    duration: "1-2 minutes",
    notes: "Practice slowly and mindfully to warm up the body"
  }));
  
  // Main practice should be the core of the workout
  // For short sessions, use 2-3 main poses
  // For medium sessions, use 3-4 main poses
  // For long sessions, use 4-6 main poses
  const mainCount = timeAvailable === 'short' ? 2 : (timeAvailable === 'medium' ? 3 : 4);
  
  // Remove warmup poses from consideration
  const remainingPoses = sortedPoses.filter(pose => 
    !warmupPoses.some(wp => wp.id === pose.id)
  );
  
  // Select main poses based on difficulty appropriate to the user's fitness level
  const mainPoses = remainingPoses.slice(0, mainCount);
  
  program.main = mainPoses.map(pose => ({
    ...pose,
    duration: "3-5 minutes",
    notes: "Focus on proper alignment and breathing"
  }));
  
  // Cooldown should always include relaxing poses
  // Always include Child's Pose and/or Corpse Pose if available
  const cooldownPoses = sortedPoses.filter(pose => 
    !warmupPoses.some(wp => wp.id === pose.id) && 
    !mainPoses.some(mp => mp.id === pose.id) && 
    (pose.healthFocus.includes('stress') || pose.healthFocus.includes('relaxation') || pose.id === 3 || pose.id === 5)
  ).slice(0, 2); // Always include 1-2 cooldown poses
  
  program.cooldown = cooldownPoses.map(pose => ({
    ...pose,
    duration: "3-5 minutes",
    notes: "Slow down and focus on deep breathing"
  }));
  
  // Combine all sections into the poses array for easy access
  program.poses = [...program.warmup, ...program.main, ...program.cooldown];
}

/**
 * Filter poses based on user fitness level
 * @param {Array} poses - The poses to filter
 * @param {string} fitnessLevel - The user's fitness level
 * @returns {Array} Filtered poses appropriate for the fitness level
 */
function filterPosesByFitness(poses, fitnessLevel) {
  if (fitnessLevel === 'beginner') {
    // Beginners should mostly get beginner poses
    return poses.filter(pose => pose.difficulty === 'beginner');
  } else if (fitnessLevel === 'intermediate') {
    // Intermediate users can handle beginner and intermediate poses
    return poses.filter(pose => pose.difficulty !== 'advanced');
  } else {
    // Advanced users can handle all poses
    return poses;
  }
}

/**
 * Map user goals to health focus areas
 * @param {string} goal - The user goal
 * @returns {string} The corresponding health focus
 */
function mapGoalToFocus(goal) {
  const goalMap = {
    'strength': 'energy',
    'flexibility': 'flexibility',
    'balance': 'balance',
    'mindfulness': 'stress',
    'relaxation': 'sleep'
  };
  
  return goalMap[goal] || 'energy';
}

/**
 * Get program duration from time selection
 * @param {string} time - The user's time selection
 * @returns {string} The formatted duration
 */
function getDurationFromTime(time) {
  const timeMap = {
    'short': '5-15 minutes',
    'medium': '16-30 minutes',
    'long': '31-60 minutes'
  };
  
  return timeMap[time] || '15-30 minutes';
}

/**
 * Format health concerns for display
 * @param {Array} concerns - Array of health concerns
 * @returns {string} Formatted concerns
 */
function formatConcerns(concerns) {
  if (!concerns || concerns.length === 0) {
    return 'general wellness';
  }
  
  const formattedConcerns = concerns.map(concern => 
    formatTag(concern)
  );
  
  if (formattedConcerns.length === 1) {
    return formattedConcerns[0];
  } else if (formattedConcerns.length === 2) {
    return `${formattedConcerns[0]} and ${formattedConcerns[1]}`;
  } else {
    const last = formattedConcerns.pop();
    return `${formattedConcerns.join(', ')}, and ${last}`;
  }
}

/**
 * Format tag text for display
 * @param {string} tag - The tag to format
 * @returns {string} The formatted tag
 */
function formatTag(tag) {
  // Replace underscores with spaces and capitalize
  return tag.replace(/_/g, ' ').replace(/\b\w/g, letter => letter.toUpperCase());
}

/**
 * Capitalize the first letter of a string
 * @param {string} string - The string to capitalize
 * @returns {string} The capitalized string
 */
function capitalize(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

/**
 * Select random poses from an array
 * @param {Array} poses - Array of poses to select from
 * @param {number} count - Number of poses to select
 * @returns {Array} Selected poses
 */
function selectRandomPoses(poses, count) {
  // If not enough poses, return all available
  if (poses.length <= count) {
    return [...poses];
  }
  
  // Shuffle and select random poses
  const shuffled = [...poses].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

/**
 * Show success message after form submission
 */
function showSuccessMessage() {
  // Create a notification element
  const notification = document.createElement('div');
  notification.className = 'notification success';
  notification.innerHTML = `
    <p>Your program has been created! View it in the My Program section.</p>
    <button class="close-notification">&times;</button>
  `;
  
  // Add to page
  document.body.appendChild(notification);
  
  // Add animation
  setTimeout(() => {
    notification.classList.add('show');
  }, 100);
  
  // Add close button functionality
  const closeButton = notification.querySelector('.close-notification');
  closeButton.addEventListener('click', () => {
    notification.classList.remove('show');
    setTimeout(() => {
      notification.remove();
    }, 300);
  });
  
  // Auto remove after 5 seconds
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 5000);
}