// Importar Three.js y OrbitControls
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

//1. Configuración de la Escena, Cámara y Renderizador
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xFFFFFF);//new THREE.Color(0x222222); // Fondo gris oscuro para mejor contraste

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true }); // Activar antialiasing
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true; // Habilitar sombras
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);
camera.position.set(8, 6, 8); // Mejor posición inicial de la cámara

//2. Agregar Controles de Orbit (opcional, pero muy útil)
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; // para un movimiento más suave
controls.dampingFactor = 0.05;
controls.enableZoom = true;
controls.enablePan = true;
controls.maxDistance = 50;
controls.minDistance = 2;

//3. Bucle de Animación
function animate() {
    requestAnimationFrame(animate);
    controls.update(); // solo si tienes OrbitControls
    renderer.render(scene, camera);
}
animate();

//4. Manejar el Redimensionamiento de la Ventana
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}, false);


// Función para crear ejes personalizados más gruesos
function createThickAxes(length, lineWidth = 0.05) {
    const group = new THREE.Group();
    
    // Eje X (rojo)
    const xGeometry = new THREE.CylinderGeometry(lineWidth, lineWidth, length, 8);
    const xMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 });
    const xAxis = new THREE.Mesh(xGeometry, xMaterial);
    xAxis.rotation.z = -Math.PI / 2;
    xAxis.position.x = length / 2;
    group.add(xAxis);
    
    // Punta del eje X
    const xTipGeometry = new THREE.ConeGeometry(lineWidth * 2, lineWidth * 4, 8);
    const xTip = new THREE.Mesh(xTipGeometry, xMaterial);
    xTip.rotation.z = -Math.PI / 2;
    xTip.position.x = length + lineWidth * 2;
    group.add(xTip);
    
    // Eje Y (verde)
    const yGeometry = new THREE.CylinderGeometry(lineWidth, lineWidth, length, 8);
    const yMaterial = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
    const yAxis = new THREE.Mesh(yGeometry, yMaterial);
    yAxis.position.y = length / 2;
    group.add(yAxis);
    
    // Punta del eje Y
    const yTipGeometry = new THREE.ConeGeometry(lineWidth * 2, lineWidth * 4, 8);
    const yTip = new THREE.Mesh(yTipGeometry, yMaterial);
    yTip.position.y = length + lineWidth * 2;
    group.add(yTip);
    
    // Eje Z (azul)
    const zGeometry = new THREE.CylinderGeometry(lineWidth, lineWidth, length, 8);
    const zMaterial = new THREE.MeshBasicMaterial({ color: 0x0000ff });
    const zAxis = new THREE.Mesh(zGeometry, zMaterial);
    zAxis.rotation.x = Math.PI / 2;
    zAxis.position.z = length / 2;
    group.add(zAxis);
    
    // Punta del eje Z
    const zTipGeometry = new THREE.ConeGeometry(lineWidth * 2, lineWidth * 4, 8);
    const zTip = new THREE.Mesh(zTipGeometry, zMaterial);
    zTip.rotation.x = Math.PI / 2;
    zTip.position.z = length + lineWidth * 2;
    group.add(zTip);
    
    return group;
}

// Crear el sistema de coordenadas principal (grande) con líneas gruesas
const thickAxes = createThickAxes(5, 0.08);
scene.add(thickAxes);

// Función para crear etiquetas de texto
function createTextLabel(text, position, color = 0xffffff) {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    canvas.width = 64;
    canvas.height = 64;
    
    context.fillStyle = `#${color.toString(16).padStart(6, '0')}`;
    context.font = '32px Arial';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(text, 32, 32);
    
    const texture = new THREE.CanvasTexture(canvas);
    const material = new THREE.SpriteMaterial({ map: texture });
    const sprite = new THREE.Sprite(material);
    sprite.position.copy(position);
    sprite.scale.set(0.5, 0.5, 0.5);
    
    return sprite;
}

// Agregar etiquetas para los ejes principales
const labelX = createTextLabel('X', new THREE.Vector3(5.5, 0, 0), 0xff0000); // Rojo para X
const labelY = createTextLabel('Y', new THREE.Vector3(0, 5.5, 0), 0x00ff00); // Verde para Y
const labelZ = createTextLabel('Z', new THREE.Vector3(0, 0, 5.5), 0x0000ff); // Azul para Z

scene.add(labelX);
scene.add(labelY);
scene.add(labelZ);

// Agregar una grilla para mejor referencia visual
const gridHelper = new THREE.GridHelper(10, 10, 0x888888, 0xcccccc); // Colores más visibles en fondo blanco
scene.add(gridHelper);

// Agregar una grilla vertical (plano XZ)
const gridHelperXZ = new THREE.GridHelper(10, 10, 0x888888, 0xcccccc);
gridHelperXZ.rotateX(Math.PI / 2);
scene.add(gridHelperXZ);

//1. Crear el objeto "padre" para el sistema de coordenadas pequeño
const smallFrame = new THREE.Group();

//2. Crear los ejes pequeños y agregarlos al grupo
const smallThickAxes = createThickAxes(1, 0.03); // Ejes más pequeños y menos gruesos
smallFrame.add(smallThickAxes);

// Agregar etiquetas para los ejes pequeños
const smallLabelX = createTextLabel('x', new THREE.Vector3(1.2, 0, 0), 0xff0000);
const smallLabelY = createTextLabel('y', new THREE.Vector3(0, 1.2, 0), 0x00ff00);
const smallLabelZ = createTextLabel('z', new THREE.Vector3(0, 0, 1.2), 0x0000ff);

smallLabelX.scale.set(0.3, 0.3, 0.3); // Etiquetas más pequeñas
smallLabelY.scale.set(0.3, 0.3, 0.3);
smallLabelZ.scale.set(0.3, 0.3, 0.3);

smallFrame.add(smallLabelX);
smallFrame.add(smallLabelY);
smallFrame.add(smallLabelZ);

//3. Agregar el grupo (el padre) a la escena
scene.add(smallFrame);


// Aplicar transformaciones al sistema de coordenadas pequeño
// Traslación: Mover el marco pequeño 2 unidades en el eje X y 1 unidad en el eje Y
smallFrame.position.set(2, 1, 0);

// Rotación: Rotar el marco pequeño 45 grados alrededor del eje Z
smallFrame.rotation.z = Math.PI / 4; // Rotamos 45 grados (pi/4 radianes)

// Crear un vector desde el origen hasta el marco de referencia hijo
function createVector(start, end, color = 0xff00ff, lineWidth = 0.02) {
    const direction = new THREE.Vector3().subVectors(end, start);
    const length = direction.length();
    
    // Crear la línea del vector
    const geometry = new THREE.CylinderGeometry(lineWidth, lineWidth, length, 8);
    const material = new THREE.MeshBasicMaterial({ color: color });
    const vectorLine = new THREE.Mesh(geometry, material);
    
    // Posicionar la línea en el punto medio
    const midPoint = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
    vectorLine.position.copy(midPoint);
    
    // Orientar la línea hacia la dirección correcta
    vectorLine.lookAt(end);
    vectorLine.rotateX(Math.PI / 2);
    
    // Crear la punta del vector
    const tipGeometry = new THREE.ConeGeometry(lineWidth * 3, lineWidth * 6, 8);
    const tip = new THREE.Mesh(tipGeometry, material);
    tip.position.copy(end);
    tip.lookAt(new THREE.Vector3().addVectors(end, direction.normalize()));
    tip.rotateX(-Math.PI / 2);
    
    const vectorGroup = new THREE.Group();
    vectorGroup.add(vectorLine);
    vectorGroup.add(tip);
    
    return vectorGroup;
}

// Agregar el vector desde el origen (0,0,0) hasta la posición del marco pequeño
const originVector = createVector(
    new THREE.Vector3(0, 0, 0), 
    smallFrame.position, 
    0xff00ff, // Color magenta
    0.03
);
scene.add(originVector);

// Crear etiqueta para el vector
const vectorLabel = createTextLabel('r', new THREE.Vector3(1, 0.5, 0), 0xff00ff);
vectorLabel.scale.set(1, 1, 1);
scene.add(vectorLabel);