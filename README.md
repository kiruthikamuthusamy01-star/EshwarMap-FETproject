# Eshwarmap - Authentic 2D Campus Map
**Sri Eshwar College of Engineering, Coimbatore**  
*Front End Technology (FET) Project — 1st Year*

---

## 🗺️ Campus Map Layout Features

- **Pencil Sketch Accuracy**: The 2D map directly maps the user's hand-drawn pencil sketch into clean, responsive SVG vectors.
- **Normal Black Asphalt Roads (`#1e293b`) with White Dashed Lane Markings**:
  - **Route 165 / Vadasithur Road**: The main two-lane road along the northern campus edge.
  - **Central Pathway**: Connects the North Road into the campus quadrangle.
  - **East Entrance Road & Corridor Road**: Enters through the **Entrance Gate**, runs directly between the **Pillaiyar Temple** and **Outer OAT**, extends in front of Outer OAT to the **Main Block**, and leads south directly to the **Corner Parking Area**.
- **Outer OAT (Open Air Theatre)**:
  - Positioned between the **Main Block** and **Temple**, with the campus road running directly along its east and south sides.
  - Features semicircular amphitheatre stepped seating lines and elevated stage.
- **Small Temple & Entrance Gate**:
  - **Pillaiyar Temple**: Compact, small traditional campus temple positioned beside the Main East Entrance Gate and road.
  - **Main East Entrance Gate**: Located on the entrance road right near Temple and Outer OAT.
- **Separate Small Grounds**:
  - **Girls Hostel Ground**: Badminton court and lawn beside Girls Hostel.
  - **Boys Hostel Ground**: Volleyball court beside Boys Hostel, moved down with a clear gap from Girls Hostel.
- **Corner Parking**:
  - Moved to the south-east corner right beside **Medical Center**, with parking bays for two-wheelers and four-wheelers.
- **Main Block with Open Central Courtyard**:
  - Features an open rectangular central space (**Central Courtyard / Open Atrium Space**) surrounded by the 3-story academic wings.
  - **Click to View All Rooms**: Clicking anywhere on the Main Block or its central courtyard opens an interactive modal directory displaying all rooms, departments, and wings.

- **AIDS Block (Specialized Studios)**:
  - **2nd Floor**: Colabspace (Collaborative AI workspace)
  - **2nd Floor**: Synap Studio (Neural computation & data intelligence)

---

## 🏛️ Main Block Directory (All Rooms & Departments)

- **3rd Floor**:
  - Algo Studio (Algorithms design & problem solving)
- **1st Floor**:
  - Maths Department
  - Code Studio (Competitive coding lab)
- **Ground Floor**:
  - English Department
  - Physics Department
  - Chemistry Department
  - Reception (Administrative visitor enquiry desk)
  - Ignite (Student startup incubator)
  - Mediamax (Multimedia audio-visual studio)
  - Placement Cell (Training & campus interview rooms)
- **Sub-Blocks & Department Wings**:
  - Science & Humanities Block (Wing F)
  - ECE Block (Wing D)
  - CSBS Block (Wing B)
  - EEE Block (Wing A)
  - CCE Block (Wing C)
  - CSE Block (Wing E)

---

## 💡 Simple 1st-Year JavaScript Structure

All code is written purely in beginner-friendly vanilla JavaScript without any external libraries:
1. `campusPlaces` array: Stores objects with `name`, `bldgId`, `blockName`, `floor`, and `details`.
2. `searchFromHero()` & `searchFromNav()`: Reads the user query and calls `performSearch()`.
3. `performSearch(query)`: Finds matching building using simple `campusPlaces.find()`, applies `.highlight-bldg` class, and scrolls to the map.
4. `clickMainBlock()`: Highlights Main Block and triggers `openMainBlockModal()`.
5. `openMainBlockModal()` / `closeMainBlockModal()`: Toggles the `.open` class on `#mainBlockModal`.
6. `selectRoomFromModal(roomName)`: Closes the modal and highlights that exact room on the map.

---

## 🚀 How to Run

1. Open File Explorer: `C:\Users\kirut\.gemini\antigravity\scratch\eshwarmap\`
2. Double-click **`index.html`** in any modern web browser (Chrome, Edge, Firefox).
