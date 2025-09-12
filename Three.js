import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

// 캔버스 추가
const canvas = document.getElementById("candle");

// 씬
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xdddddd);

// 카메라
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 2, 5);

// 렌더러
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// 조명
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(5, 10, 7.5);
scene.add(light);
scene.add(new THREE.AmbientLight(0xffffff, 0.5));

// 컨트롤
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;

// 모델 로드
const loader = new GLTFLoader();
loader.load(
    "./model/three_candles_and_a_golden_candlestick/scene.gltf",
    (gltf) => {
    gltf.scene.scale.set(0.01, 0.01, 0.01);   // 필요시 조정
    gltf.scene.position.set(0, 0, 0);
    scene.add(gltf.scene);
    },
    undefined,
    (err) => console.error("모델 로드 실패:", err)
);



// 리사이즈 대응
function resize() {
  // canvas 스타일 크기(clientWidth/Height)를 실제 렌더러 크기로 반영
  const width  = canvas.clientWidth;
  const height = canvas.clientHeight;

  // 내부 버퍼 크기만 조정 (세 번째 인자 false = style 크기 변경 안 함)
  renderer.setSize(width, height, false);

  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}
window.addEventListener("resize", resize);
resize();

// 렌더 루프
function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
}
animate();