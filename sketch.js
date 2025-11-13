// HYPERSIGIL SYNCHRONICITY TRACKER
// A ritualistic visualization system for tracking magical operations and synchronicities

let entries = [];
let camera3D;
let selectedNode = null;
let time = 0;
let viewMode = 'constellation'; // 'constellation' or 'timeline'

// Visual parameters
const COLORS = {
    bloodRed: '#8B0000',
    darkGreen: '#0D2818',
    gold: '#FFD700',
    black: '#000000'
};

class HypersigilEntry {
    constructor(data) {
        this.id = data.id || Date.now() + Math.random();
        this.timestamp = data.timestamp || Date.now();
        this.title = data.title;
        this.moonPhase = data.moonPhase;
        this.celestialObjects = data.celestialObjects;
        this.codeParams = data.codeParams;
        this.intention = data.intention;
        this.externalEvents = data.externalEvents;

        // Generate unique sigil based on entry data
        this.sigil = this.generateSigilData();

        // 3D position in constellation
        this.position = this.calculatePosition();
        this.rotation = createVector(random(TWO_PI), random(TWO_PI), random(TWO_PI));
        this.rotationSpeed = createVector(
            random(-0.01, 0.01),
            random(-0.01, 0.01),
            random(-0.01, 0.01)
        );
    }

    generateSigilData() {
        // Create unique sigil based on chaos magic principles
        // Uses date hash, title, and numerical parameters
        const seed = this.hashString(this.title + this.timestamp);
        const numGlyphs = 3 + (seed % 5); // 3-7 glyphs per sigil

        let glyphs = [];
        for (let i = 0; i < numGlyphs; i++) {
            const glyphSeed = seed + i * 137; // Golden angle for distribution
            glyphs.push({
                type: ['circle', 'triangle', 'line', 'spiral'][glyphSeed % 4],
                angle: (glyphSeed * 137.5) % 360, // Golden angle
                radius: 20 + (glyphSeed % 40),
                size: 10 + (glyphSeed % 20),
                depth: -10 + (glyphSeed % 20)
            });
        }

        return {
            glyphs: glyphs,
            outerRing: (seed % 3) > 0, // Occasionally add outer ring
            centerDot: (seed % 2) === 0,
            rotationOffset: seed % 360,
            color: this.getSigilColor()
        };
    }

    getSigilColor() {
        // Color based on moon phase
        const phaseColors = {
            'new': [139, 0, 0], // Blood red for new moon
            'full': [255, 215, 0], // Gold for full moon
            'waxing-crescent': [200, 100, 0],
            'first-quarter': [220, 150, 0],
            'waxing-gibbous': [240, 200, 0],
            'waning-gibbous': [200, 180, 50],
            'last-quarter': [180, 100, 50],
            'waning-crescent': [160, 50, 50]
        };
        return phaseColors[this.moonPhase] || [255, 215, 0];
    }

    hashString(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            hash = ((hash << 5) - hash) + str.charCodeAt(i);
            hash = hash & hash;
        }
        return Math.abs(hash);
    }

    calculatePosition() {
        // Position in 3D space based on timestamp and other factors
        if (viewMode === 'constellation') {
            // Spherical distribution with some clustering
            const phi = random(TWO_PI);
            const theta = random(PI);
            const radius = 200 + random(-50, 50);

            return createVector(
                radius * sin(theta) * cos(phi),
                radius * sin(theta) * sin(phi),
                radius * cos(theta)
            );
        } else {
            // Timeline view - spread along a path
            const index = entries.length;
            const t = index * 0.5;
            return createVector(
                cos(t) * 150 + random(-20, 20),
                index * 30 - 200,
                sin(t) * 150 + random(-20, 20)
            );
        }
    }

    update() {
        this.rotation.add(this.rotationSpeed);
    }

    render() {
        push();
        translate(this.position.x, this.position.y, this.position.z);

        // Apply rotation
        rotateX(this.rotation.x);
        rotateY(this.rotation.y);
        rotateZ(this.rotation.z);

        // Render sigil
        this.renderSigil();

        pop();
    }

    renderSigil() {
        const s = this.sigil;

        // Set color with glow
        stroke(s.color[0], s.color[1], s.color[2]);
        strokeWeight(2);
        fill(s.color[0], s.color[1], s.color[2], 50);

        // Outer ring
        if (s.outerRing) {
            push();
            rotateX(HALF_PI);
            torus(40, 3, 24, 16);
            pop();
        }

        // Center dot
        if (s.centerDot) {
            sphere(5);
        }

        // Render each glyph
        for (let glyph of s.glyphs) {
            push();

            rotateZ(radians(glyph.angle + s.rotationOffset));
            translate(glyph.radius, 0, glyph.depth);

            switch(glyph.type) {
                case 'circle':
                    push();
                    rotateX(HALF_PI);
                    torus(glyph.size, 2, 16, 8);
                    pop();
                    break;

                case 'triangle':
                    push();
                    rotateX(HALF_PI);
                    beginShape();
                    for (let i = 0; i < 3; i++) {
                        let angle = TWO_PI / 3 * i;
                        let x = cos(angle) * glyph.size;
                        let y = sin(angle) * glyph.size;
                        vertex(x, y);
                    }
                    endShape(CLOSE);
                    pop();
                    break;

                case 'line':
                    line(0, -glyph.size, 0, 0, glyph.size, 0);
                    break;

                case 'spiral':
                    beginShape();
                    noFill();
                    for (let t = 0; t < TWO_PI * 2; t += 0.2) {
                        let r = t * 2;
                        let x = cos(t) * r;
                        let y = sin(t) * r;
                        vertex(x, y, 0);
                    }
                    endShape();
                    break;
            }

            pop();
        }
    }

    distanceToCamera(camPos) {
        return dist(this.position.x, this.position.y, this.position.z,
                   camPos.x, camPos.y, camPos.z);
    }
}

function setup() {
    createCanvas(windowWidth, windowHeight, WEBGL);

    // Load saved entries from localStorage
    loadEntries();

    // Setup camera
    camera3D = createCamera();
    camera3D.setPosition(0, 0, 800);
    camera3D.lookAt(0, 0, 0);

    // Setup UI event listeners
    setupUI();

    // Update node count
    updateNodeCount();
}

function draw() {
    background(0);
    time += 0.01;

    // Ambient lighting for depth
    ambientLight(50, 50, 50);
    pointLight(139, 0, 0, 300, 0, 200);
    pointLight(13, 40, 24, -300, 0, 200);

    // Organic camera movement
    if (!mouseIsPressed) {
        let camX = cos(time * 0.1) * 600;
        let camY = sin(time * 0.07) * 200;
        let camZ = 500 + sin(time * 0.05) * 200;
        camera3D.setPosition(camX, camY, camZ);
        camera3D.lookAt(0, 0, 0);
    }

    // Manual orbit control with mouse
    if (mouseIsPressed) {
        orbitControl();
    }

    // Update and render all entries
    for (let entry of entries) {
        entry.update();
        entry.render();
    }

    // Draw synchronicity connections
    drawSynchronicityLines();

    // Draw central axis/grid for reference
    drawReferenceGrid();
}

function drawSynchronicityLines() {
    // Connect entries that are temporally close (within 48 hours)
    const FORTYFIGHT_HOURS = 48 * 60 * 60 * 1000;

    strokeWeight(1);

    for (let i = 0; i < entries.length; i++) {
        for (let j = i + 1; j < entries.length; j++) {
            let e1 = entries[i];
            let e2 = entries[j];

            let timeDiff = Math.abs(e1.timestamp - e2.timestamp);

            if (timeDiff < FORTYFIGHT_HOURS) {
                // Line intensity based on temporal proximity
                let proximity = 1 - (timeDiff / FORTYFIGHT_HOURS);
                let alpha = proximity * 100;

                // Color based on moon phase similarity
                stroke(139, 0, 0, alpha);

                // Thickness based on proximity
                strokeWeight(0.5 + proximity * 2);

                line(e1.position.x, e1.position.y, e1.position.z,
                     e2.position.x, e2.position.y, e2.position.z);
            }
        }
    }
}

function drawReferenceGrid() {
    // Subtle grid for spatial reference
    push();
    stroke(13, 40, 24, 30);
    strokeWeight(0.5);

    // XY plane grid
    for (let i = -500; i <= 500; i += 100) {
        line(i, -500, 0, i, 500, 0);
        line(-500, i, 0, 500, i, 0);
    }

    pop();
}

function mousePressed() {
    // Check if a node was clicked
    checkNodeSelection();
}

function checkNodeSelection() {
    let camPos = createVector(camera3D.eyeX, camera3D.eyeY, camera3D.eyeZ);

    // Find closest node to click ray
    let closestEntry = null;
    let closestDist = Infinity;

    for (let entry of entries) {
        // Simple distance check (in a real implementation, would use ray casting)
        let screenPos = worldToScreen(entry.position);
        let d = dist(mouseX, mouseY, screenPos.x, screenPos.y);

        if (d < 50 && d < closestDist) {
            closestDist = d;
            closestEntry = entry;
        }
    }

    if (closestEntry) {
        showDetailView(closestEntry);
    }
}

function worldToScreen(pos) {
    // Convert 3D world position to 2D screen position
    let cam = camera3D;

    // This is a simplified projection - p5.js doesn't expose projection matrix easily
    let x = map(pos.x, -400, 400, 0, width);
    let y = map(pos.y, -400, 400, 0, height);

    return createVector(x, y);
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}

// ===== DATA MANAGEMENT =====

function loadEntries() {
    let saved = localStorage.getItem('hypersigilEntries');
    if (saved) {
        let data = JSON.parse(saved);
        entries = data.map(d => new HypersigilEntry(d));
    }
}

function saveEntries() {
    let data = entries.map(e => ({
        id: e.id,
        timestamp: e.timestamp,
        title: e.title,
        moonPhase: e.moonPhase,
        celestialObjects: e.celestialObjects,
        codeParams: e.codeParams,
        intention: e.intention,
        externalEvents: e.externalEvents
    }));

    localStorage.setItem('hypersigilEntries', JSON.stringify(data));
}

function addEntry(formData) {
    let entry = new HypersigilEntry(formData);
    entries.push(entry);
    saveEntries();
    updateNodeCount();
}

function exportData() {
    let data = entries.map(e => ({
        id: e.id,
        timestamp: e.timestamp,
        date: new Date(e.timestamp).toISOString(),
        title: e.title,
        moonPhase: e.moonPhase,
        celestialObjects: e.celestialObjects,
        codeParams: e.codeParams,
        intention: e.intention,
        externalEvents: e.externalEvents
    }));

    let json = JSON.stringify(data, null, 2);
    let blob = new Blob([json], { type: 'application/json' });
    let url = URL.createObjectURL(blob);

    let a = document.createElement('a');
    a.href = url;
    a.download = `hypersigil-data-${Date.now()}.json`;
    a.click();
}

// ===== UI MANAGEMENT =====

function setupUI() {
    // Add entry button
    document.getElementById('add-entry-btn').addEventListener('click', () => {
        document.getElementById('entry-form').classList.remove('hidden');
    });

    // Cancel button
    document.getElementById('cancel-btn').addEventListener('click', () => {
        document.getElementById('entry-form').classList.add('hidden');
        document.getElementById('hypersigil-form').reset();
    });

    // Form submission
    document.getElementById('hypersigil-form').addEventListener('submit', (e) => {
        e.preventDefault();

        let formData = {
            title: document.getElementById('title').value,
            moonPhase: document.getElementById('moon-phase').value,
            celestialObjects: document.getElementById('celestial-objects').value,
            codeParams: document.getElementById('code-params').value,
            intention: document.getElementById('intention').value,
            externalEvents: document.getElementById('external-events').value,
            timestamp: Date.now()
        };

        addEntry(formData);

        document.getElementById('entry-form').classList.add('hidden');
        document.getElementById('hypersigil-form').reset();
    });

    // Export button
    document.getElementById('export-btn').addEventListener('click', exportData);

    // Toggle view button
    document.getElementById('toggle-view-btn').addEventListener('click', toggleView);

    // Close detail view
    document.getElementById('close-detail').addEventListener('click', () => {
        document.getElementById('detail-view').classList.add('hidden');
    });
}

function updateNodeCount() {
    document.getElementById('count').textContent = entries.length;
}

function showDetailView(entry) {
    let detail = document.getElementById('detail-content');
    let date = new Date(entry.timestamp);

    detail.innerHTML = `
        <h2>${entry.title}</h2>

        <div class="sigil-preview">
            <p style="font-size: 10px; color: #8B0000;">◈ SIGIL HASH: ${entry.id.toString(16).toUpperCase()} ◈</p>
        </div>

        <h3>TEMPORAL DATA</h3>
        <p><strong>Timestamp:</strong> ${date.toLocaleString()}</p>
        <p><strong>Moon Phase:</strong> ${entry.moonPhase}</p>
        <p><strong>Celestial Objects:</strong> ${entry.celestialObjects || 'None noted'}</p>

        <h3>OPERATION PARAMETERS</h3>
        <p><strong>Code Parameters:</strong></p>
        <pre style="background: rgba(0,0,0,0.5); padding: 10px; overflow-x: auto;">${entry.codeParams || 'None'}</pre>

        <h3>INTENTION</h3>
        <p>${entry.intention || 'Not specified'}</p>

        <h3>EXTERNAL SYNCHRONICITIES (48hr window)</h3>
        <p>${entry.externalEvents || 'None recorded yet'}</p>

        <h3>CONNECTIONS</h3>
        <p>Connected to ${countConnections(entry)} other operations within temporal threshold</p>
    `;

    document.getElementById('detail-view').classList.remove('hidden');
}

function countConnections(entry) {
    const FORTYFIGHT_HOURS = 48 * 60 * 60 * 1000;
    let count = 0;

    for (let other of entries) {
        if (other.id !== entry.id) {
            let timeDiff = Math.abs(entry.timestamp - other.timestamp);
            if (timeDiff < FORTYFIGHT_HOURS) {
                count++;
            }
        }
    }

    return count;
}

function toggleView() {
    viewMode = viewMode === 'constellation' ? 'timeline' : 'constellation';

    // Recalculate positions for all entries
    entries.forEach(entry => {
        entry.position = entry.calculatePosition();
    });
}
