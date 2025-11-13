# HYPERSIGIL SYNCHRONICITY TRACKER

A ritualistic visualization system for tracking patterns between magical operations and real-world manifestations. Built with p5.js WebGL, this tool serves as both a functional logging system and a meditative interface for pattern recognition in chaos magic practice.

![Dark occult interface with 3D constellation visualization]

## CONCEPT

In chaos magic, hypersigils are extended magical operations that unfold over time. This tracker allows practitioners to:
- Log magical workings with temporal and astronomical data
- Generate unique sigil glyphs algorithmically for each operation
- Visualize temporal relationships between operations and synchronicities
- Track patterns across lunar phases and celestial phenomena
- Identify clusters of manifestation and synchronistic events

The tool itself becomes part of the practice—a scrying mirror for pattern recognition.

## FEATURES

### 🜏 Data Logging
- **Temporal Data**: Automatic timestamp, manual astronomical notation
- **Moon Phase Tracking**: Built-in lunar phase selector
- **Celestial Objects**: Track planetary positions, retrogrades, conjunctions
- **Code Parameters**: Log numerical/textual parameters used in operations
- **Intention Recording**: Document the purpose of each operation
- **Synchronicity Window**: 48-hour event tracking for manifestations

### 🜍 Algorithmic Sigil Generation
Each entry generates a unique 3D sigil based on chaos magic principles:
- **Deterministic but Chaotic**: Same input = same sigil, but unpredictable
- **Title Hashing**: String converted to geometric seed
- **Temporal Encoding**: Timestamp influences structure
- **Lunar Coloring**: Moon phase determines color palette
- **Geometric Primitives**: Circles, triangles, lines, spirals
- **3D Extrusion**: Glyphs exist in three-dimensional space

### 🜛 3D Constellation Visualization
- **Spatial Distribution**: Entries float in 3D space
- **Rotating Sigils**: Each glyph rotates at unique speed
- **Organic Camera**: Autonomous gentle orbit movement
- **Manual Control**: Drag to orbit, click nodes for details
- **Synchronicity Lines**: Connections between temporally proximate events
- **Dark Aesthetic**: Blood red, dark green, gold on black

### 🜔 Pattern Recognition
- **Temporal Proximity Mapping**: Lines connect events within 48 hours
- **Line Intensity**: Visual weight based on time distance
- **Connection Counting**: See how many operations cluster together
- **Lunar Phase Patterns**: Color coding reveals phase-based clustering
- **View Modes**: Toggle between constellation and timeline views

### 🜃 Data Management
- **localStorage Persistence**: Data survives browser sessions
- **JSON Export**: Download complete dataset for external analysis
- **Form Input**: Clean interface for detailed entry logging
- **Detail Views**: Click any node to see full operation data

## USAGE

### Opening the Interface
Simply open `index.html` in a modern web browser. The 3D visualization will load with any previously saved entries.

### Adding a New Hypersigil Entry
1. Click **+ NEW HYPERSIGIL** button
2. Fill in the ritual form:
   - **Title**: Name of the operation/hypersigil
   - **Moon Phase**: Current lunar phase during working
   - **Celestial Objects**: Planets, aspects, phenomena
   - **Code Parameters**: Numbers, words, or JSON used
   - **Intention**: The purpose/goal
   - **External Events**: Leave blank initially, fill within 48 hours
3. Click **INSCRIBE** to add to constellation

### Navigating the Constellation
- **Auto-Orbit**: Camera automatically orbits when idle
- **Manual Control**: Click and drag to orbit manually
- **Node Selection**: Click any sigil to view full details
- **View Toggle**: Switch between constellation and timeline modes

### Tracking Synchronicities
1. When unusual events occur within 48 hours of an operation
2. Click the relevant node to open detail view
3. Manually edit localStorage or re-log with updated external events
4. The system visually connects temporally proximate operations

### Exporting Data
- Click **EXPORT DATA** to download JSON file
- Contains all entries with full metadata
- Use for backup or external analysis (R, Python, spreadsheets)

## TECHNICAL DETAILS

### File Structure
```
hypersigil-synchronicity-tracker/
├── index.html          # Main HTML structure
├── style.css           # Dark occult aesthetic styling
├── sketch.js           # p5.js WebGL visualization logic
└── README.md          # This file
```

### Dependencies
- **p5.js** (v1.7.0): Canvas and WebGL rendering
- Loaded from CDN, no local installation needed

### Browser Compatibility
- Modern browsers with WebGL support
- Tested on Chrome, Firefox, Safari
- Requires localStorage for persistence

### Data Storage
- All data stored in browser localStorage
- Key: `hypersigilEntries`
- Format: JSON array of entry objects
- No server required, fully client-side

### Color Palette
```javascript
Blood Red:   #8B0000 (rgb(139, 0, 0))
Dark Green:  #0D2818 (rgb(13, 40, 24))
Gold:        #FFD700 (rgb(255, 215, 0))
Black:       #000000 (rgb(0, 0, 0))
```

## CHAOS MAGIC THEORY

### Sigil Generation Algorithm
The system follows chaos magic principles:

1. **Intention → Symbol**: Title string hashed to numeric seed
2. **Temporal Encoding**: Timestamp adds entropic variation
3. **Geometric Reduction**: Seed determines glyph count and types
4. **Golden Angle**: 137.5° distribution (Fibonacci spiral)
5. **3D Extension**: Depth adds dimensionality to traditional sigils
6. **Charging Through Observation**: Viewing the constellation is the charging mechanism

### Synchronicity Threshold
The 48-hour window is based on:
- Traditional hermetic "sphere of influence" timing
- Psychological window for pattern recognition
- Balance between meaningful connections and noise

### Why Algorithmic Generation?
- **Removes Conscious Interference**: No artistic choices pollute intention
- **Reproducible**: Same operation = same sigil (useful for verification)
- **Unpredictable**: Hash functions create chaotic-seeming results
- **Consistent Visual Language**: All sigils share geometric vocabulary

## RITUAL USE SUGGESTIONS

### Regular Practice
1. **Pre-Operation**: Log intention before performing working
2. **Post-Operation**: Add code parameters and specifics
3. **48-Hour Watch**: Note synchronicities as they occur
4. **Weekly Review**: Orbit the constellation, look for patterns
5. **Monthly Export**: Download data, analyze trends

### Pattern Recognition
- Look for clusters around specific moon phases
- Notice which types of operations connect most
- Track time lag between operation and manifestation
- Identify recurring numerical patterns in parameters

### The Tool as Ritual
- The act of logging is a closing ritual
- Viewing the constellation is a meditation/scrying practice
- Export and analysis is divination
- The system externalizes your magical memory

## CUSTOMIZATION

### Modifying Colors
Edit `COLORS` object in `sketch.js`:
```javascript
const COLORS = {
    bloodRed: '#8B0000',
    darkGreen: '#0D2818',
    gold: '#FFD700',
    black: '#000000'
};
```

### Adjusting Synchronicity Window
Change the threshold in `drawSynchronicityLines()`:
```javascript
const FORTYFIGHT_HOURS = 48 * 60 * 60 * 1000; // milliseconds
```

### Adding More Form Fields
1. Add input to `index.html` form
2. Capture in form submission handler
3. Add to `HypersigilEntry` class constructor
4. Update `saveEntries()` to include new field
5. Display in `showDetailView()`

### Modifying Sigil Aesthetics
Edit `renderSigil()` method in `HypersigilEntry` class:
- Adjust glyph types
- Change size/scale parameters
- Add new geometric primitives
- Modify rotation behaviors

## ADVANCED USAGE

### Importing Existing Data
```javascript
// In browser console
let data = [/* your JSON data */];
localStorage.setItem('hypersigilEntries', JSON.stringify(data));
location.reload();
```

### Clearing All Data
```javascript
// In browser console (WARNING: Irreversible)
localStorage.removeItem('hypersigilEntries');
location.reload();
```

### Accessing Raw Data
```javascript
// In browser console
let data = JSON.parse(localStorage.getItem('hypersigilEntries'));
console.table(data);
```

## PHILOSOPHY

This tool emerges from the intersection of:
- **Chaos Magic**: Results-oriented practical sorcery
- **Data Visualization**: Pattern recognition through visual encoding
- **Generative Art**: Algorithmic aesthetics
- **Quantified Self**: Tracking for insight
- **Ritual Technology**: Tools that are themselves magical practice

The goal is not to reduce magic to data, but to create a scrying mirror that reveals patterns our conscious mind might miss. The algorithm generates sigils because conscious design would impose our expectations onto the symbols. The 3D space represents the multidimensional nature of synchronicity.

By logging and observing, we participate in the strange loop between intention and manifestation.

## LICENSE

This is ritual technology. Use it, modify it, share it.
No restrictions. Do what thou wilt.

## ACKNOWLEDGMENTS

Built with p5.js and the spirit of chaos magic.
Inspired by Austin Osman Spare, Grant Morrison, and the datasphere.

---

*"Nothing is true, everything is permitted."*
*— Hassan-i Sabbāh*
