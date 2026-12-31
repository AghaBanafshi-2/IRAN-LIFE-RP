import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
const loader=new GLTFLoader();
export function loadCharacter(){return loader.loadAsync('https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/CesiumMan/glTF-Binary/CesiumMan.glb')}
export function loadCarModel(){return loader.loadAsync('https://threejs.org/examples/models/gltf/ferrari.glb')}
