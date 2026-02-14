// Set up scene, camera, and renderer
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xffb3ba); // Set scene background to pink
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById('canvas-container').appendChild(renderer.domElement);

// Create a group for the Minecraft-style heart (made of cubes)
const heartGroup = new THREE.Group();
scene.add(heartGroup);

// Define a simple 2D heart shape in a grid (1 = cube, 0 = empty)
const heartPattern = [
    [0,0,1,0,0,0,1,0,0],
    [0,1,1,1,0,1,1,1,0],
    [1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1],
    [0,1,1,1,1,1,1,1,0],
    [0,0,1,1,1,1,1,0,0],
    [0,0,0,1,1,1,0,0,0],
    [0,0,0,0,1,0,0,0,0]
];

// Cube size and material
const cubeSize = 0.5;
const cubeMaterial = new THREE.MeshPhongMaterial({ color: 0xff0000 }); // Bright red

// Build the heart by placing cubes based on the pattern (3 layers deep for 3D effect)
for (let z = 0; z < 3; z++) { // Depth layers
    for (let y = 0; y < heartPattern.length; y++) {
        for (let x = 0; x < heartPattern[y].length; x++) {
            if (heartPattern[y][x] === 1) {
                const cubeGeometry = new THREE.BoxGeometry(cubeSize, cubeSize, cubeSize);
                const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
                cube.position.set(
                    (x - heartPattern[y].length / 2) * cubeSize,
                    (heartPattern.length - y - heartPattern.length / 2) * cubeSize,
                    z * cubeSize
                );
                heartGroup.add(cube);
            }
        }
    }
}

// Add ambient light for base illumination
const ambientLight = new THREE.AmbientLight(0x404040, 0.3);
scene.add(ambientLight);

// Add directional light that follows the camera (spotlight effect)
const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
directionalLight.castShadow = true;
scene.add(directionalLight);

// Orbit controls for mouse interaction
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
camera.position.z = 10;

// Animation loop
function animate() {
    requestAnimationFrame(animate);
    
    // Update light position to follow the camera (always illuminates the viewed side)
    directionalLight.position.copy(camera.position).normalize().multiplyScalar(10);
    directionalLight.target = heartGroup; // Point towards the heart group
    
    heartGroup.rotation.y += 0.005; // Subtle auto-rotation
    controls.update();
    renderer.render(scene, camera);
}
animate();

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});