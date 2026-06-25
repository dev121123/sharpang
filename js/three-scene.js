// ============================================
// THREE.JS 3D BACKGROUND EFFECTS
// Premium animated background with particles and shapes
// ============================================

let scene, camera, renderer, particles, geometricShapes;
let mouseX = 0, mouseY = 0;
let windowHalfX = window.innerWidth / 2;
let windowHalfY = window.innerHeight / 2;

function initThreeJS() {
    // Create scene
    scene = new THREE.Scene();

    // Setup camera
    camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    camera.position.z = 50;

    // Setup renderer
    renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    // Add canvas to hero section
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        const canvas = renderer.domElement;
        canvas.style.position = 'absolute';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.zIndex = '1';
        canvas.style.pointerEvents = 'none';
        heroSection.insertBefore(canvas, heroSection.firstChild);
    }

    // Create particle system
    createParticles();

    // Create floating geometric shapes
    createGeometricShapes();

    // Add mouse move listener
    document.addEventListener('mousemove', onMouseMove, false);

    // Handle window resize
    window.addEventListener('resize', onWindowResize, false);

    // Start animation
    animate();
}

function createParticles() {
    const particleCount = 200;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    // Gold color palette
    const goldColor1 = new THREE.Color(0xD4AF37);
    const goldColor2 = new THREE.Color(0xF4A460);
    const whiteColor = new THREE.Color(0xFFFFFF);

    for (let i = 0; i < particleCount * 3; i += 3) {
        // Random positions
        positions[i] = (Math.random() - 0.5) * 100;
        positions[i + 1] = (Math.random() - 0.5) * 100;
        positions[i + 2] = (Math.random() - 0.5) * 50;

        // Random colors (gold tones)
        const colorChoice = Math.random();
        const color = colorChoice < 0.33 ? goldColor1 :
            colorChoice < 0.66 ? goldColor2 : whiteColor;

        colors[i] = color.r;
        colors[i + 1] = color.g;
        colors[i + 2] = color.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
        size: 0.5,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });

    particles = new THREE.Points(geometry, material);
    scene.add(particles);
}

function createGeometricShapes() {
    geometricShapes = new THREE.Group();

    // Create various geometric shapes
    const shapes = [
        { geometry: new THREE.OctahedronGeometry(2, 0), color: 0xD4AF37 },
        { geometry: new THREE.TetrahedronGeometry(1.5, 0), color: 0xF4A460 },
        { geometry: new THREE.IcosahedronGeometry(1.8, 0), color: 0xFFD700 },
        { geometry: new THREE.BoxGeometry(2, 2, 2), color: 0xD4AF37 },
        { geometry: new THREE.TorusGeometry(1.5, 0.5, 8, 16), color: 0xF4A460 }
    ];

    shapes.forEach((shapeData, index) => {
        const material = new THREE.MeshBasicMaterial({
            color: shapeData.color,
            wireframe: true,
            transparent: true,
            opacity: 0.3
        });

        const mesh = new THREE.Mesh(shapeData.geometry, material);

        // Random positions
        mesh.position.x = (Math.random() - 0.5) * 80;
        mesh.position.y = (Math.random() - 0.5) * 60;
        mesh.position.z = (Math.random() - 0.5) * 40;

        // Random rotation
        mesh.rotation.x = Math.random() * Math.PI;
        mesh.rotation.y = Math.random() * Math.PI;

        // Store initial position for animation
        mesh.userData.initialX = mesh.position.x;
        mesh.userData.initialY = mesh.position.y;
        mesh.userData.speed = 0.001 + Math.random() * 0.002;

        geometricShapes.add(mesh);
    });

    scene.add(geometricShapes);
}

function onMouseMove(event) {
    mouseX = (event.clientX - windowHalfX) * 0.05;
    mouseY = (event.clientY - windowHalfY) * 0.05;
}

function onWindowResize() {
    windowHalfX = window.innerWidth / 2;
    windowHalfY = window.innerHeight / 2;

    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
    requestAnimationFrame(animate);

    const time = Date.now() * 0.0005;

    // Animate particles
    if (particles) {
        particles.rotation.y += 0.001;
        particles.rotation.x += 0.0005;

        // Gentle floating motion
        const positions = particles.geometry.attributes.position.array;
        for (let i = 1; i < positions.length; i += 3) {
            positions[i] += Math.sin(time + positions[i]) * 0.01;
        }
        particles.geometry.attributes.position.needsUpdate = true;
    }

    // Animate geometric shapes
    if (geometricShapes) {
        geometricShapes.children.forEach((shape, index) => {
            // Rotate shapes
            shape.rotation.x += 0.005 + (index * 0.001);
            shape.rotation.y += 0.003 + (index * 0.001);

            // Floating animation
            shape.position.y = shape.userData.initialY + Math.sin(time + index) * 2;
            shape.position.x = shape.userData.initialX + Math.cos(time + index) * 1.5;
        });
    }

    // Camera follows mouse (subtle parallax)
    camera.position.x += (mouseX - camera.position.x) * 0.05;
    camera.position.y += (-mouseY - camera.position.y) * 0.05;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initThreeJS);
} else {
    initThreeJS();
}

console.log('✅ Three.js 3D scene loaded - Animated particles and geometric shapes');
