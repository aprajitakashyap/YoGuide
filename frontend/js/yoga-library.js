// Yoga library functionality

// Database of yoga poses
const yogaPoses = [
  {
    id: 1,
    name: "Mountain Pose (Tadasana)",
    sanskritName: "Tadasana",
    image: "/images/MountainPose.jpeg", // Corrected path
    difficulty: "beginner",
    duration: "short",
    healthFocus: ["stress", "balance", "energy"],
    description: "A fundamental standing pose that improves posture, balance, and body awareness.",
    benefits: [
      "Improves posture",
      "Strengthens thighs, knees, and ankles",
      "Increases body awareness",
      "Reduces stress and anxiety"
    ],
    instructions: [
      "Stand with feet together or hip-width apart",
      "Ground down through all four corners of your feet",
      "Engage your thigh muscles",
      "Lengthen your spine and reach the crown of your head toward the ceiling",
      "Relax your shoulders down and back",
      "Breathe deeply for 5-10 breaths"
    ]
  },
  {
    id: 2,
    name: "Downward-Facing Dog",
    sanskritName: "Adho Mukha Svanasana",
    image: "/images/Downward-Facing Dog.jpeg", // Corrected path
    difficulty: "beginner",
    duration: "medium",
    healthFocus: ["back_pain", "energy", "flexibility"],
    description: "An all-over stretch that builds strength and flexibility while calming the mind.",
    benefits: [
      "Strengthens the arms, shoulders, and back",
      "Stretches the hamstrings, calves, and spine",
      "Energizes the body",
      "Relieves back pain",
      "Calms the mind"
    ],
    instructions: [
      "Start on hands and knees with wrists under shoulders and knees under hips",
      "Tuck your toes and lift your hips up and back",
      "Straighten your legs as much as comfortable",
      "Press your chest toward your thighs",
      "Keep your head between your arms",
      "Hold for 5-10 breaths"
    ]
  },
  {
    id: 3,
    name: "Child's Pose",
    sanskritName: "Balasana",
    image: "/images/ChildPose.jpg", // Corrected path
    difficulty: "beginner",
    duration: "short",
    healthFocus: ["stress", "back_pain", "sleep"],
    description: "A restful pose that gently stretches the back and promotes relaxation.",
    benefits: [
      "Gently stretches the lower back, hips, and thighs",
      "Relieves stress and fatigue",
      "Calms the mind",
      "Helps alleviate back pain",
      "Improves sleep quality"
    ],
    instructions: [
      "Kneel on the floor with knees apart or together",
      "Sit back on your heels",
      "Extend your arms forward and lower your torso between your knees",
      "Rest your forehead on the floor",
      "Relax your shoulders and breathe deeply",
      "Hold for 1-3 minutes"
    ]
  },
  {
    id: 4,
    name: "Cat-Cow Pose",
    sanskritName: "Marjaryasana-Bitilasana",
    image: "public/images/CatCowPose.jpg", // Corrected path
    difficulty: "beginner",
    duration: "short",
    healthFocus: ["back_pain", "flexibility", "stress"],
    description: "A gentle flow between two poses that increases spine flexibility and relieves tension.",
    benefits: [
      "Improves spine flexibility",
      "Stretches the back, neck, and torso",
      "Relieves back pain and stress",
      "Improves posture and balance",
      "Massages and stimulates internal organs"
    ],
    instructions: [
      "Start on your hands and knees with wrists under shoulders and knees under hips",
      "For Cow: Inhale, drop your belly, lift your chest and look up",
      "For Cat: Exhale, round your spine, tuck your chin to your chest",
      "Continue flowing between the two positions with your breath",
      "Repeat for 10-20 breaths"
    ]
  },
  {
    id: 5,
    name: "Corpse Pose",
    sanskritName: "Savasana",
    image: "/images/Corpse Pose.jpg", // Corrected path
    difficulty: "beginner",
    duration: "long",
    healthFocus: ["stress", "sleep", "relaxation"],
    description: "A restful pose typically used at the end of yoga practice for deep relaxation.",
    benefits: [
      "Deeply relaxes the body and mind",
      "Reduces stress and anxiety",
      "Lowers blood pressure",
      "Improves sleep quality",
      "Increases mental clarity"
    ],
    instructions: [
      "Lie on your back with legs extended and slightly apart",
      "Place arms at your sides with palms facing up",
      "Close your eyes and relax your entire body",
      "Breathe naturally and allow your body to feel heavy",
      "Stay in this pose for 5-15 minutes",
      "To exit, slowly wiggle fingers and toes, then stretch and roll to one side"
    ]
  },
  {
    id: 6,
    name: "Seated Forward Bend",
    sanskritName: "Paschimottanasana",
    image: "/images/Seated Forward Bend.jpeg", // Corrected path
    difficulty: "intermediate",
    duration: "medium",
    healthFocus: ["flexibility", "stress", "digestion"],
    description: "A seated forward fold that stretches the entire back of the body and calms the mind.",
    benefits: [
      "Stretches the spine, hamstrings, and shoulders",
      "Calms the mind and reduces stress",
      "Stimulates the liver, kidneys, and digestive organs",
      "Improves digestion",
      "Relieves headache and fatigue"
    ],
    instructions: [
      "Sit with legs extended in front of you",
      "Inhale and lengthen your spine",
      "Exhale and hinge at the hips to fold forward",
      "Reach for your feet or ankles (use a strap if needed)",
      "Keep your back straight and chest open",
      "Hold for 1-3 minutes while breathing deeply"
    ]
  },
  {
    id: 7,
    name: "Cobra Pose",
    sanskritName: "Bhujangasana",
    image: "/images/Cobra Pose.jpg", // Corrected path
    difficulty: "beginner",
    duration: "short",
    healthFocus: ["back_pain", "energy", "flexibility"],
    description: "A gentle backbend that strengthens the spine and opens the chest.",
    benefits: [
      "Strengthens the spine",
      "Opens the chest and shoulders",
      "Stimulates abdominal organs",
      "Increases energy and reduces fatigue",
      "Helps relieve stress and mild depression"
    ],
    instructions: [
      "Lie on your stomach with legs extended",
      "Place hands under shoulders with elbows close to body",
      "Press into your hands and lift your chest off the floor",
      "Keep elbows slightly bent and shoulders relaxed",
      "Keep your lower body grounded",
      "Hold for 15-30 seconds while breathing deeply"
    ]
  },
  {
    id: 8,
    name: "Bridge Pose",
    sanskritName: "Setu Bandha Sarvangasana",
    image: "/images/Bridge Pose.jpg", // Corrected path
    difficulty: "intermediate",
    duration: "medium",
    healthFocus: ["back_pain", "stress", "energy"],
    description: "A gentle backbend that opens the chest and strengthens the lower body.",
    benefits: [
      "Strengthens the back, glutes, and hamstrings",
      "Opens the chest and shoulders",
      "Stimulates the thyroid gland",
      "Improves circulation",
      "Reduces anxiety and stress"
    ],
    instructions: [
      "Lie on your back with knees bent and feet hip-width apart",
      "Place arms alongside your body with palms down",
      "Press into your feet and lift your hips toward the ceiling",
      "Engage your glutes and thighs",
      "Keep your neck relaxed and chin away from chest",
      "Hold for 30-60 seconds while breathing deeply"
    ]
  },
  {
    id: 9,
    name: "Legs Up The Wall",         
    sanskritName: "Viparita Karani",
    image: "/images/Legs Up The Wall.webp", // Corrected path
    difficulty: "beginner",
    duration: "long",
    healthFocus: ["stress", "sleep", "circulation"],
    description: "A restorative inversion that promotes relaxation and improves circulation.",
    benefits: [
      "Reduces swelling in the legs and feet",
      "Relieves tired legs",
      "Calms the mind",
      "Improves circulation",
      "Helps with insomnia and sleep issues"
    ],
    instructions: [
      "Sit with one side of your body against a wall",
      "Swing your legs up the wall as you lower your back to the floor",
      "Move your buttocks as close to the wall as comfortable",
      "Relax your arms at your sides with palms up",
      "Close your eyes and breathe deeply",
      "Hold for 5-15 minutes"
    ]
  },
  {
    id: 10,
    name: "Seated Twist",
    sanskritName: "Ardha Matsyendrasana",
    image: "/images/Seated Twist .jpg", // Corrected path
    difficulty: "intermediate",
    duration: "medium",
    healthFocus: ["digestion", "back_pain", "flexibility"],
    description: "A seated spinal twist that improves digestion and increases spine mobility.",
    benefits: [
      "Improves digestion and metabolism",
      "Increases spine mobility",
      "Stretches the shoulders, hips, and neck",
      "Relieves back pain",
      "Detoxifies internal organs"
    ],
    instructions: [
      "Sit with legs extended in front of you",
      "Bend your right knee and place the foot outside your left thigh",
      "Bend your left knee and tuck the foot by your right hip",
      "Place your right hand behind you for support",
      "Bring your left elbow to the outside of your right knee",
      "Inhale to lengthen your spine, exhale to twist deeper",
      "Hold for 30-60 seconds, then repeat on the other side"
    ]
  },
  {
    id: 11,
    name: "Warrior I",
    sanskritName: "Virabhadrasana I",
    image: "/images/Warrior.jpeg", // Corrected path
    difficulty: "intermediate",
    duration: "medium",
    healthFocus: ["strength", "balance", "energy"],
    description: "A powerful standing pose that builds strength and focus.",
    benefits: [
      "Strengthens the legs, arms, and back",
      "Opens the chest and shoulders",
      "Improves balance and stability",
      "Increases energy and concentration",
      "Builds confidence and courage"
    ],
    instructions: [
      "Start in a standing position and step one foot back 3-4 feet",
      "Turn your back foot out at a 45-degree angle",
      "Bend your front knee to 90 degrees, keeping it over the ankle",
      "Square your hips and shoulders to the front of the mat",
      "Raise your arms overhead with palms facing each other",
      "Look up at your hands and breathe deeply",
      "Hold for 30-60 seconds, then repeat on the other side"
    ]
  },
  {
    id: 12,
    name: "Happy Baby Pose",
    sanskritName: "Ananda Balasana",
    image: "/images/Happy Baby Pose.jpg", // Corrected path
    difficulty: "beginner",
    duration: "medium",
    healthFocus: ["flexibility", "stress", "back_pain"],
    description: "A gentle pose that opens the hips and releases the lower back.",
    benefits: [
      "Gently stretches the inner thighs and groin",
      "Releases tension in the lower back",
      "Calms the mind and reduces stress",
      "Improves flexibility in the hips",
      "Aids in better digestion"
    ],
    instructions: [
      "Lie on your back",
      "Bend your knees toward your chest",
      "Grasp the outsides of your feet with your hands",
      "Open your knees wider than your torso, toward your armpits",
      "Gently push your feet up into your hands while pulling down",
      "Keep your back flat on the floor",
      "Hold for 30-60 seconds while breathing deeply"
    ]
  }
];

/**
 * Load yoga poses into the library section
 */
export function loadYogaPoses() {
  const posturesContainer = document.getElementById('postures-container');
  
  if (posturesContainer) {
    // Clear existing poses
    posturesContainer.innerHTML = '';
    
    // Add all poses to the container
    yogaPoses.forEach(pose => {
      posturesContainer.appendChild(createPoseCard(pose));
    });
  }
}

/**
 * Create a yoga pose card element
 * @param {Object} pose - The pose data object
 * @returns {HTMLElement} The pose card element
 */
function createPoseCard(pose) {
  const card = document.createElement('div');
  card.className = 'posture-card';
  card.dataset.id = pose.id;
  
  // Add health focus data attributes for filtering
  pose.healthFocus.forEach(focus => {
    card.dataset[focus] = true;
  });
  
  // Add difficulty and duration data attributes for filtering
  card.dataset.difficulty = pose.difficulty;
  card.dataset.duration = pose.duration;
  
  card.innerHTML = `
    <img src="${pose.image}" alt="${pose.name}" class="posture-image">
    <div class="posture-content">
      <h3 class="posture-title">${pose.name}</h3>
      <p>${pose.sanskritName}</p>
      <div class="posture-tags">
        ${pose.healthFocus.map(focus => `<span class="posture-tag">${formatTag(focus)}</span>`).join('')}
      </div>
      <p class="posture-difficulty">Difficulty: ${capitalize(pose.difficulty)}</p>
    </div>
  `;
  
  // Add click event to show pose details
  card.addEventListener('click', () => {
    showPoseDetails(pose);
  });
  
  return card;
}

/**
 * Show detailed information about a pose in a modal
 * @param {Object} pose - The pose data object
 */
function showPoseDetails(pose) {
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

/**
 * Set up filter functionality for the yoga library
 */
export function setupFilters() {
  const healthFilter = document.getElementById('health-filter');
  const difficultyFilter = document.getElementById('difficulty-filter');
  const durationFilter = document.getElementById('duration-filter');
  
  if (healthFilter && difficultyFilter && durationFilter) {
    // Add event listeners to filters
    healthFilter.addEventListener('change', applyFilters);
    difficultyFilter.addEventListener('change', applyFilters);
    durationFilter.addEventListener('change', applyFilters);
  }
}

/**
 * Apply selected filters to the yoga poses
 */
function applyFilters() {
  const healthFilter = document.getElementById('health-filter').value;
  const difficultyFilter = document.getElementById('difficulty-filter').value;
  const durationFilter = document.getElementById('duration-filter').value;
  
  const poseCards = document.querySelectorAll('.posture-card');
  
  poseCards.forEach(card => {
    let showCard = true;
    
    // Apply health focus filter
    if (healthFilter !== 'all') {
      showCard = showCard && card.dataset[healthFilter] === 'true';
    }
    
    // Apply difficulty filter
    if (difficultyFilter !== 'all') {
      showCard = showCard && card.dataset.difficulty === difficultyFilter;
    }
    
    // Apply duration filter
    if (durationFilter !== 'all') {
      showCard = showCard && card.dataset.duration === durationFilter;
    }
    
    // Show or hide card based on filters
    if (showCard) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

/**
 * Get a specific pose by ID
 * @param {number} id - The ID of the pose to retrieve
 * @returns {Object|null} The pose object or null if not found
 */
export function getPoseById(id) {
  return yogaPoses.find(pose => pose.id === id) || null;
}

/**
 * Get poses by health focus
 * @param {string} healthFocus - The health focus to filter by
 * @returns {Array} Array of pose objects matching the health focus
 */
export function getPosesByHealthFocus(healthFocus) {
  return yogaPoses.filter(pose => pose.healthFocus.includes(healthFocus));
}

/**
 * Get poses by difficulty level
 * @param {string} difficulty - The difficulty level to filter by
 * @returns {Array} Array of pose objects matching the difficulty
 */
export function getPosesByDifficulty(difficulty) {
  return yogaPoses.filter(pose => pose.difficulty === difficulty);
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