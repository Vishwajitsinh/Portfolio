document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Smooth Scrolling (Handled by CSS) ---
    // Removed JS implementation to avoid conflicts with native CSS smooth scrolling.

    // --- 2. Scroll Reveal Animation ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.hidden').forEach((el) => observer.observe(el));

    // --- 3. Dynamic Terminal Typing Effect & Interaction ---
    const terminalOutput = document.getElementById('typing-text');

    // File System Emulation
    const fileSystem = {
        'simuphys.py': 'https://github.com/Vishwajitsinh/SimuPhys',
        'rag_assistant.py': 'https://github.com/Vishwajitsinh/RAG-Terminal-Assistant',
        'sentinel_ai.py': 'https://github.com/Vishwajitsinh/Heartbeat_analyzer',
        'file_organizer.py': 'https://github.com/Vishwajitsinh/File_organizer',
        'solver.py': 'https://github.com/Vishwajitsinh/integration_project',
        'resume.pdf': 'assets/files/ATS_resume-2.pdf'
    };

    const typeSequence = [
        { html: '<span class="prompt">user@vishwajit:~$</span> ./init_profile.sh', pause: 800 },
        { html: '<span class="output">Loading Skills... [||||||||||] 100%</span>', pause: 600 },
        { html: '<span class="output">> Python, C++, PyTorch Loaded.</span>', pause: 400 },
        { html: '<span class="output">> RAG Pipeline Optimized.</span>', pause: 400 },
        { html: '<span class="output">> System Online. Interactive Shell Ready.</span>', pause: 400 },
        { html: '<span class="info">Type "help" for a list of commands.</span>', pause: 0 }
    ];

    async function runTypeEffect() {
        terminalOutput.innerHTML = '';
        for (const step of typeSequence) {
            terminalOutput.innerHTML += `<div>${step.html}</div>`;
            terminalOutput.scrollTop = terminalOutput.scrollHeight;
            await new Promise(r => setTimeout(r, step.pause));
        }
        initInteractiveTerminal();
    }

    function initInteractiveTerminal() {
        // Create Input Line
        const inputLine = document.createElement('div');
        inputLine.className = 'input-line';
        inputLine.innerHTML = `
            <span class="prompt">user@vishwajit:~$</span>
            <input type="text" class="cmd-input" autocomplete="off" spellcheck="false" autofocus>
        `;
        terminalOutput.appendChild(inputLine);

        const input = inputLine.querySelector('.cmd-input');
        input.focus();
        terminalOutput.scrollTop = terminalOutput.scrollHeight;

        // Keep focus
        terminalOutput.parentElement.addEventListener('click', () => input.focus());

        input.addEventListener('keydown', function (e) {
            // Tab Autocomplete
            if (e.key === 'Tab') {
                e.preventDefault();
                const currentVal = this.value;
                const parts = currentVal.split(' ');

                // Only autocomplete if we have a command and are traversing files
                // Or just autocomplete files if it's the first arg (less likely) or second arg

                const lastWord = parts[parts.length - 1];

                // Find matches in fileSystem
                const matches = Object.keys(fileSystem).filter(f => f.startsWith(lastWord));

                if (matches.length > 0) {
                    // Simple autocomplete: pick first match
                    // If we have "python s", match is "simuphys.py"
                    // New value: "python simuphys.py"

                    parts[parts.length - 1] = matches[0];
                    this.value = parts.join(' ');
                }
                return;
            }

            if (e.key === 'Enter') {
                const command = this.value.trim();

                // Disable old input
                this.disabled = true;

                // Process Command
                processCommand(command);
            }
        });
    }

    function processCommand(cmd) {
        const parts = cmd.split(' ');
        const mainCmd = parts[0].toLowerCase();
        const arg = parts[1];

        let response = '';
        let isError = false;

        switch (mainCmd) {
            case 'help':
                response = `<span class="info">Available commands:</span><br>
                            - <span class="info">ls</span>: List projects (files)<br>
                            - <span class="info">python [file.py]</span>: Run/Open project<br>
                            - <span class="info">cat [file]</span>: View file info<br>
                            - <span class="info">clear</span>: Clear terminal<br>`;
                break;
            case 'ls':
                response = Object.keys(fileSystem).map(f => `<span class="info">${f}</span>`).join('  ');
                break;
            case 'clear':
                terminalOutput.innerHTML = '';
                initInteractiveTerminal();
                return; // Exit early
            case 'python':
            case 'open':
                if (!arg) {
                    response = `<span class="error">Error: Missing filename. Try "ls" to see files.</span>`;
                    isError = true;
                } else if (fileSystem[arg]) {
                    response = `<span class="output">Opening ${arg}...</span>`;
                    // Wait a bit for effect then open
                    setTimeout(() => window.open(fileSystem[arg], '_blank'), 1000);
                } else {
                    response = `<span class="error">Error: File not found: ${arg}</span>`;
                    isError = true;
                }
                break;
            case 'cat':
                if (fileSystem[arg]) {
                    response = `<span class="output">Content of ${arg}: Link -> ${fileSystem[arg]}</span>`;
                } else {
                    response = `<span class="error">Error: File not found.</span>`;
                    isError = true;
                }
                break;
            case '':
                response = '';
                break;
            default:
                response = `<span class="error">Command not found: ${mainCmd}</span>`;
                isError = true;
        }

        if (response) {
            const outputDiv = document.createElement('div');
            outputDiv.innerHTML = response;
            terminalOutput.appendChild(outputDiv);
        }

        // New Input Line
        initInteractiveTerminal();
    }

    runTypeEffect();


    // --- 4. 3D Tilt Effect for Cards ---
    const cards = document.querySelectorAll('.project-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Calculate center
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // Rotation strength
            const rotateX = ((y - centerY) / centerY) * -10; // Max 10 deg
            const rotateY = ((x - centerX) / centerX) * 10;

            card.style.setProperty('--x', `${x}px`);
            card.style.setProperty('--y', `${y}px`);

            // Apply 3D Transform
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });

    console.log("Portfolio System Online: v1.1 [Interactive] + 3D Engine");

    // --- 5. Neural Network Background Particles & 3D Shape ---
    initParticles();

    // --- 6. Mobile Menu Toggle ---
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');

            // Toggle icon
            const icon = mobileBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Close menu when clicking a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileBtn.querySelector('i').classList.remove('fa-times');
                mobileBtn.querySelector('i').classList.add('fa-bars');
            });
        });
    }

    // --- 7. Active Link Highlighting & Button Ripple ---
    // Ripple Effect Logic
    document.querySelectorAll('.btn, .contact-btn, .nav-links a, .btn-resume').forEach(btn => {
        btn.addEventListener('click', function (e) {
            // Remove any old ripples
            const oldRipple = this.querySelector('.ripple');
            if (oldRipple) oldRipple.remove();

            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const circle = document.createElement('span');
            const diameter = Math.max(rect.width, rect.height);
            const radius = diameter / 2;

            circle.style.width = circle.style.height = `${diameter}px`;
            circle.style.left = `${x - radius}px`;
            circle.style.top = `${y - radius}px`;
            circle.style.position = 'absolute';
            circle.style.borderRadius = '50%';
            circle.style.transform = 'scale(0)';
            circle.style.animation = 'ripple 0.6s linear';
            circle.style.backgroundColor = 'rgba(100, 255, 218, 0.4)'; // Cyan ripple
            circle.style.pointerEvents = 'none';
            circle.classList.add('ripple');

            this.style.position = 'relative';
            this.style.overflow = 'hidden'; // Ensure ripple stays inside

            this.appendChild(circle);
        });
    });

    // Active Section Highlight
    const sections = document.querySelectorAll('section, header');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        // Header doesn't always have ID 'hero', let's fix that if needed or just assume.
        // Actually header class="hero" usually doesn't need a nav link highlight unless 'About' maps to it?
        // Let's match current ID with nav links href.

        navItems.forEach(a => {
            a.classList.remove('active-link');
            if (a.getAttribute('href').includes(current)) {
                a.classList.add('active-link');
            }
        });
    });
});


function initParticles() {
    const canvas = document.getElementById('bg-canvas');
    const ctx = canvas.getContext('2d');

    let width, height;
    let particles = [];

    // Configuration
    const particleCount = 70;
    const connectionDistance = 150;
    const mouseDistance = 200;

    // Resize handling
    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    }
    window.addEventListener('resize', resize);
    resize();

    // Mouse tracking
    const mouse = { x: null, y: null };
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.x;
        mouse.y = e.y;
    });
    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    // --- Particle Class ---
    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 1.5;
            this.vy = (Math.random() - 0.5) * 1.5;
            this.size = Math.random() * 2 + 1;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;
        }

        draw() {
            ctx.fillStyle = 'rgba(100, 255, 218, 0.5)';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    // --- 3D Shape (Icosahedron) Logic ---
    let hue = 0;
    const t = (1 + Math.sqrt(5)) / 2; // Golden Ratio

    // Vertices of Icosahedron
    const vertices = [
        [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
        [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
        [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]
    ];

    // Edges (indices of connected vertices)
    const edges = [
        [0, 11], [0, 5], [0, 1], [0, 7], [0, 10],
        [1, 5], [1, 9], [1, 8], [1, 7],
        [2, 11], [2, 10], [2, 6], [2, 3], [2, 4],
        [3, 4], [3, 9], [3, 8], [3, 6],
        [4, 9], [4, 5], [4, 11], [5, 9],
        [6, 7], [6, 10], [7, 8],
        [8, 9], [10, 11]
    ]; // (Subset for visual cleanliness, full wireframe is many lines)
    // Actually let's just rotate points and simple connections or draw full mesh?
    // Let's implement full mesh connections for completeness:
    // Every vertex in an icosahedron has 5 neighbors. 
    // The above list is incomplete. Let's just use a simple rotating CUBE if lines are too complex,
    // Or just connect all vertices within distance X for a "cloud" shape that looks rigid.
    // Let's stick to the list above, it creates a nice geometric "artifact".

    function draw3DShape() {
        // Center of the screen or offset
        const cx = width * 0.85; // Right side
        const cy = height * 0.2; // Top area
        const scale = 40;

        const time = Date.now() * 0.001;

        // Rotation angles
        const angleX = time * 0.5;
        const angleY = time * 0.8;

        ctx.strokeStyle = `rgba(100, 255, 218, 0.3)`;
        ctx.lineWidth = 1.5;

        // Project and Draw Edges
        // A full icosahedron logic is verbose. Let's do a simple rotating "Hypercube" (Cube inside Cube)
        // Or just the points above.

        // Let's use the vertices we have.
        // We need to rotate them.

        const projected = vertices.map(v => {
            let [x, y, z] = v;

            // Rotate Y
            let x1 = x * Math.cos(angleY) - z * Math.sin(angleY);
            let z1 = z * Math.cos(angleY) + x * Math.sin(angleY);

            // Rotate X
            let y2 = y * Math.cos(angleX) - z1 * Math.sin(angleX);
            let z2 = z1 * Math.cos(angleX) + y * Math.sin(angleX);

            // Project 2D (weak perspective)
            // z2 is depth. 
            const fov = 300;
            const scaleProj = fov / (fov + z2 + 5);

            return {
                x: cx + x1 * scale,
                y: cy + y2 * scale
            };
        });

        // Draw Edges (Connect all close points to make a mesh)
        // Or strictly strictly use edges.
        // Let's just connect every point to every other point if distance is small (mesh effect)
        // This is easier than listing all 30 edges manually and looks "AI".

        for (let i = 0; i < projected.length; i++) {
            for (let j = i + 1; j < projected.length; j++) {
                const dist = Math.hypot(projected[i].x - projected[j].x, projected[i].y - projected[j].y);
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(projected[i].x, projected[i].y);
                    ctx.lineTo(projected[j].x, projected[j].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        // Draw Particles
        particles.forEach((p, index) => {
            p.update();
            p.draw();

            // Connections
            for (let j = index + 1; j < particles.length; j++) {
                const p2 = particles[j];
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < connectionDistance) {
                    ctx.strokeStyle = `rgba(100, 255, 218, ${1 - dist / connectionDistance})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.stroke();
                }
            }

            // Mouse
            if (mouse.x != null) {
                const dx = p.x - mouse.x;
                const dy = p.y - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < mouseDistance) {
                    ctx.strokeStyle = `rgba(100, 255, 218, ${1 - dist / mouseDistance})`;
                    ctx.lineWidth = 1.5;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                }
            }
        });

        // Draw 3D Shape
        draw3DShape();

        requestAnimationFrame(animate);
    }

    animate();
}
