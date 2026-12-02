/**
 * Eshwarmap - Simple JavaScript Code
 * Designed for 1st Year Front End Technology (FET) Project
 * Sri Eshwar College of Engineering, Coimbatore
 */

// ========================================================
// 1. CAMPUS DATA: ALL ROOMS, DEPARTMENTS & BUILDINGS
// ========================================================
const campusPlaces = [
  // Special Studios (AIDS Block & Main Block)
  {
    name: "Colabspace",
    bldgId: "bldg-aids",
    blockName: "AIDS Block",
    floor: "Second Floor",
    category: "studio",
    details: "Collaborative AI workspace and project lab."
  },
  {
    name: "Synap Studio",
    bldgId: "bldg-aids",
    blockName: "AIDS Block",
    floor: "Second Floor",
    category: "studio",
    details: "Neural computation and data intelligence studio."
  },
  {
    name: "Code Studio",
    bldgId: "bldg-main",
    blockName: "Main Block",
    floor: "First Floor",
    category: "studio",
    details: "Coding and competitive programming lab."
  },
  {
    name: "Algo Studio",
    bldgId: "bldg-main",
    blockName: "Main Block",
    floor: "Third Floor",
    category: "studio",
    details: "Algorithms design and problem solving studio."
  },
  {
    name: "Ignite",
    bldgId: "bldg-main",
    blockName: "Main Block",
    floor: "Ground Floor",
    category: "studio",
    details: "Student startup incubator and entrepreneurship hub."
  },
  {
    name: "Mediamax",
    bldgId: "bldg-main",
    blockName: "Main Block",
    floor: "Ground Floor",
    category: "studio",
    details: "Multimedia audio-visual and recording studio."
  },
  {
    name: "Placement Cell",
    bldgId: "bldg-main",
    blockName: "Main Block",
    floor: "Ground Floor",
    category: "studio",
    details: "Campus recruitment training and interview rooms."
  },

  // Main Block Departments
  {
    name: "English Department",
    bldgId: "bldg-main",
    blockName: "Main Block",
    floor: "Ground Floor",
    category: "dept",
    details: "English & Foreign Languages department."
  },
  {
    name: "Maths Department",
    bldgId: "bldg-main",
    blockName: "Main Block",
    floor: "First Floor",
    category: "dept",
    details: "Mathematics department and computation tutorials."
  },
  {
    name: "Physics Department",
    bldgId: "bldg-main",
    blockName: "Main Block",
    floor: "Ground Floor",
    category: "dept",
    details: "Engineering Physics experimental laboratories."
  },
  {
    name: "Chemistry Department",
    bldgId: "bldg-main",
    blockName: "Main Block",
    floor: "Ground Floor",
    category: "dept",
    details: "Engineering Chemistry department and analytical laboratories."
  },
  {
    name: "Reception",
    bldgId: "bldg-main",
    blockName: "Main Block",
    floor: "Ground Floor",
    category: "amenity",
    details: "Main administrative reception, information and visitor enquiry desk."
  },

  // Main Block Department Wings
  {
    name: "Science & Humanities Block",
    bldgId: "bldg-main",
    blockName: "Main Block (Wing F)",
    floor: "Ground & First Floor",
    category: "block",
    details: "First year foundational classes and basic sciences."
  },
  {
    name: "ECE Block",
    bldgId: "bldg-main",
    blockName: "Main Block (Wing D)",
    floor: "Core East Wing",
    category: "block",
    details: "Electronics & Communication Engineering department."
  },
  {
    name: "CSBS Block",
    bldgId: "bldg-main",
    blockName: "Main Block (Wing B)",
    floor: "North-East Wing",
    category: "block",
    details: "Computer Science and Business Systems department."
  },
  {
    name: "EEE Block",
    bldgId: "bldg-main",
    blockName: "Main Block (Wing A)",
    floor: "North-West Wing",
    category: "block",
    details: "Electrical and Electronics Engineering department."
  },
  {
    name: "CCE Block",
    bldgId: "bldg-main",
    blockName: "Main Block (Wing C)",
    floor: "South-West Wing",
    category: "block",
    details: "Computer and Communication Engineering department."
  },
  {
    name: "CSE Block",
    bldgId: "bldg-main",
    blockName: "Main Block (Wing E)",
    floor: "Core IT Wing",
    category: "block",
    details: "Computer Science and Engineering main department."
  },

  // Hostels & Sports Grounds
  {
    name: "Girls Hostel",
    bldgId: "bldg-girls-hostel",
    blockName: "Girls Hostel",
    floor: "North-West Campus",
    category: "hostel",
    details: "Residential accommodations and dining for women students."
  },
  {
    name: "Girls Hostel Ground",
    bldgId: "bldg-girls-ground",
    blockName: "Girls Hostel Small Ground",
    floor: "Beside Girls Hostel",
    category: "hostel",
    details: "Small sports & badminton ground dedicated for Girls Hostel students."
  },
  {
    name: "Boys Hostel",
    bldgId: "bldg-boys-hostel",
    blockName: "Boys Hostel",
    floor: "West Campus",
    category: "hostel",
    details: "Sri Eshwar Boys Hostel residential complex."
  },
  {
    name: "Boys Hostel Ground",
    bldgId: "bldg-boys-ground",
    blockName: "Boys Hostel Small Ground",
    floor: "Beside Boys Hostel",
    category: "hostel",
    details: "Small sports & volleyball ground dedicated for Boys Hostel students."
  },
  {
    name: "Ground",
    bldgId: "bldg-ground",
    blockName: "Main Sports Stadium & Ground",
    floor: "South-West Campus",
    category: "amenity",
    details: "Main college athletics track, football/cricket sports field."
  },

  // Academic Blocks & Labs
  {
    name: "Tech Park",
    bldgId: "bldg-tech-park",
    blockName: "Tech Park",
    floor: "North-East Campus",
    category: "block",
    details: "Industry incubation and advanced research labs."
  },
  {
    name: "AIDS Block",
    bldgId: "bldg-aids",
    blockName: "AIDS Block",
    floor: "Ground, 1st & 2nd Floor",
    category: "block",
    details: "Houses Colabspace and Synap Studio on the Second Floor."
  },
  {
    name: "Mech Block",
    bldgId: "bldg-mech",
    blockName: "Mech Block",
    floor: "South of AIDS Block",
    category: "block",
    details: "Mechanical engineering laboratories & workshops."
  },
  {
    name: "Main Block",
    bldgId: "bldg-main",
    blockName: "Main Block (Core Campus Hub)",
    floor: "3 Floors (GF, 1F, 3F)",
    category: "block",
    details: "Prominent 3-story core with administration, departments, specialized studios, and open central courtyard."
  },
  {
    name: "Drone Block",
    bldgId: "bldg-drone",
    blockName: "Drone Block",
    floor: "South of Boys Hostel",
    category: "amenity",
    details: "Drone Tech research lab and aerial testing arena."
  },

  // Amenities, OAT, Temple, Gate & Parking
  {
    name: "Temple",
    bldgId: "bldg-temple",
    blockName: "Pillaiyar Temple",
    floor: "Beside East Entrance Gate & Road",
    category: "amenity",
    details: "Small compact campus temple dedicated to Lord Ganesha, located beside the Entrance Gate and road."
  },
  {
    name: "Entrance",
    bldgId: "bldg-entrance",
    blockName: "East Entrance Gate",
    floor: "East Campus near Temple & Outer OAT",
    category: "amenity",
    details: "Main East Entrance Gate on the road near Pillaiyar Temple and Outer OAT."
  },
  {
    name: "Outer OAT",
    bldgId: "bldg-oat",
    blockName: "Outer OAT (Open Air Theatre)",
    floor: "Between Main Block & Temple (Beside Road)",
    category: "amenity",
    details: "Compact outdoor amphitheatre with stepped seating, cultural fests, and student events."
  },
  {
    name: "Parking",
    bldgId: "bldg-parking",
    blockName: "Parking Area",
    floor: "South-East Corner beside Medical Center",
    category: "amenity",
    details: "Vehicle parking bays for students and faculty located at the south-east corner next to Medical Center."
  },
  {
    name: "Tea Shop",
    bldgId: "bldg-teashop",
    blockName: "Tea Shop",
    floor: "Beside Drone Block",
    category: "amenity",
    details: "Café, fresh hot tea, coffee, and student snacks."
  },
  {
    name: "Amenity",
    bldgId: "bldg-amenity",
    blockName: "Amenity Center",
    floor: "South Campus Row",
    category: "amenity",
    details: "Student store for stationery, snacks, and daily essentials."
  },
  {
    name: "Copier Center",
    bldgId: "bldg-copier",
    blockName: "Copier Center",
    floor: "South Campus Row",
    category: "amenity",
    details: "Document printing, photocopying, and project binding."
  },
  {
    name: "Medical Center",
    bldgId: "bldg-medical",
    blockName: "Medical Center",
    floor: "South Campus Row",
    category: "amenity",
    details: "SECET Student Health Clinic and first-aid center."
  }
];

// ========================================================
// 2. SEARCH FUNCTIONS
// ========================================================

// 1. Search from Hero landing input
function searchFromHero() {
  const query = document.getElementById("heroSearchInput").value.trim();
  performSearch(query);
}

// 2. Search from sticky navbar input
function searchFromNav() {
  const query = document.getElementById("mapSearchInput").value.trim();
  performSearch(query);
}

// 3. Main search logic
function performSearch(query) {
  if (!query) {
    alert("Please enter a room or building name to search!");
    return;
  }

  // Clear previous active highlights
  resetMap();

  const q = query.toLowerCase();

  // Find matching place in campusPlaces array
  const found = campusPlaces.find(place => 
    place.name.toLowerCase().includes(q) ||
    place.blockName.toLowerCase().includes(q) ||
    (q === "oat" && place.bldgId === "bldg-oat")
  );

  if (found) {
    // Highlight the building element
    const bldg = document.getElementById(found.bldgId);
    if (bldg) {
      bldg.classList.add("highlight-bldg");
      document.getElementById("map-section").scrollIntoView({ behavior: "smooth" });
    }

    // Update the information banner
    document.getElementById("infoText").innerHTML = `
      <strong>📍 Found: ${found.name}</strong>
      <span>Located in <b>${found.blockName}</b> &bull; Floor: <b>${found.floor}</b> (${found.details})</span>
    `;
  } else {
    document.getElementById("infoText").innerHTML = `
      <strong>No match found for "${query}"</strong>
      <span>Try searching: Colabspace, Algo studio, Outer OAT, Temple, Girls Hostel Ground...</span>
    `;
  }
}

// ========================================================
// 3. MAP CLICK HANDLERS
// ========================================================

// 1. Click on any building on the SVG map
function clickBldg(id) {
  resetMap();
  const place = campusPlaces.find(p => p.bldgId === id);
  if (place) {
    const el = document.getElementById(id);
    if (el) el.classList.add("highlight-bldg");

    document.getElementById("infoText").innerHTML = `
      <strong>📍 Selected: ${place.name}</strong>
      <span>${place.blockName} &bull; ${place.floor} &bull; ${place.details}</span>
    `;
  }
}

// 2. Click on Main Block -> Highlights it and opens room directory modal
function clickMainBlock() {
  resetMap();
  const mainBldg = document.getElementById("bldg-main");
  if (mainBldg) mainBldg.classList.add("highlight-bldg");

  document.getElementById("infoText").innerHTML = `
    <strong>📍 Selected: Main Block (3-Story Core)</strong>
    <span>Central Courtyard &bull; Viewing all departments, wings, and specialized studios.</span>
  `;

  openMainBlockModal();
}

// 3. Click on room tags inside AIDS Block (Colabspace / Synap Studio)
function clickRoom(roomKey, event) {
  if (event) event.stopPropagation(); // Avoid triggering parent building click
  const searchKey = roomKey.replace("-", " ");
  performSearch(searchKey);
}

// 4. Category filter buttons on landing page
function filterCategory(catKey) {
  resetMap();

  const matches = campusPlaces.filter(p => p.category === catKey);
  matches.forEach(m => {
    const el = document.getElementById(m.bldgId);
    if (el) el.classList.add("highlight-bldg");
  });

  document.getElementById("map-section").scrollIntoView({ behavior: "smooth" });

  document.getElementById("infoText").innerHTML = `
    <strong>Category Filter: ${catKey.toUpperCase()}</strong>
    <span>Showing all matching places on the map. Click any building to view details.</span>
  `;
}

// 5. Reset all highlights on the map
function resetMap() {
  document.querySelectorAll(".map-bldg").forEach(el => {
    el.classList.remove("highlight-bldg");
  });
}

// ========================================================
// 4. MAIN BLOCK DIRECTORY MODAL
// ========================================================

// Open the modal
function openMainBlockModal() {
  const modal = document.getElementById("mainBlockModal");
  if (modal) modal.classList.add("open");
}

// Close the modal
function closeMainBlockModal() {
  const modal = document.getElementById("mainBlockModal");
  if (modal) modal.classList.remove("open");
}

// When a room pill button inside the modal is clicked
function selectRoomFromModal(roomName) {
  closeMainBlockModal();
  performSearch(roomName);
}

// ========================================================
// 5. EVENT LISTENERS
// ========================================================

// Search when pressing "Enter" in input fields
document.getElementById("heroSearchInput").addEventListener("keypress", (e) => {
  if (e.key === "Enter") searchFromHero();
});

document.getElementById("mapSearchInput").addEventListener("keypress", (e) => {
  if (e.key === "Enter") searchFromNav();
});

// Close modal when clicking on dark backdrop outside modal card
window.addEventListener("click", (e) => {
  const modal = document.getElementById("mainBlockModal");
  if (e.target === modal) closeMainBlockModal();
});

// Close modal when pressing "Escape" key
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMainBlockModal();
});

console.log("Eshwarmap simple 2D map ready!");
