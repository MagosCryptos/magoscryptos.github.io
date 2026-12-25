import {
	CanvasTexture,
	Color,
	MeshPhysicalMaterial,
	MirroredRepeatWrapping,
	SRGBColorSpace
} from 'three';
import grain from '#lib/bone.webp';

/**
 * MeshPhysicalMaterial settings, and what else a thing is made of. A colour is a design
 * token (app.css) or a value
 */
export const MATERIALS = {
	Bone: { color: '--color-bone', metalness: 0, roughness: 0.55, clearcoat: 0, grained: true },
	Brass: { color: '#c9963f', metalness: 1, roughness: 0.28, clearcoat: 0, forged: true },
	Iron: { color: '--color-iron', metalness: 1, roughness: 0.5, clearcoat: 0, forged: true },
	Obsidian: { color: '--color-eigengrau', metalness: 0.1, roughness: 0.15, clearcoat: 1 }
};

/**
 * The colour a token stands for on the page now, in words three.js takes
 * @param {string} color
 */
const resolved = (color) =>
	color.startsWith('--')
		? getComputedStyle(document.documentElement).getPropertyValue(color).trim()
		: color;

// What the scene's light and tone mapping take from bone, given back, so that face on
// it is the colour of the page
const GAIN = [1.3, 1.28, 0.95];

/**
 * Bone with the grain the flat logo has. Plain until that loads
 * @param {string} color
 * @param {() => void} onload
 */
function boneTexture(color, onload) {
	const canvas = document.createElement('canvas');
	canvas.width = canvas.height = 224;
	const context = canvas.getContext('2d');
	context.fillStyle = color;
	context.fillRect(0, 0, canvas.width, canvas.height);

	const texture = new CanvasTexture(canvas);
	texture.colorSpace = SRGBColorSpace;
	texture.wrapS = texture.wrapT = MirroredRepeatWrapping;
	texture.anisotropy = 8;

	const image = new Image();
	image.onload = () => {
		// Twice over: the tone mapping washes out about half of it
		for (let i = 0; i < 2; i++) context.drawImage(image, 0, 0, canvas.width, canvas.height);
		texture.needsUpdate = true;
		onload();
	};
	image.src = grain;
	return texture;
}

/**
 * Light that hangs in the scene as the flat logo's gradient does on the page: dark at the
 * top, lit a quarter of the way down, dark at the bottom. What turns, turns through it, and
 * leaves it as it turns away: then the real light is enough
 * @param {import('three').Material} material
 */
function forge(material) {
	material.onBeforeCompile = (shader) => {
		shader.vertexShader =
			`varying float vHeight;\nvarying float vFacing;\n${shader.vertexShader}`.replace(
				'#include <project_vertex>',
				`#include <project_vertex>
			vHeight = (modelMatrix * vec4(transformed, 1.0)).y;
			vFacing = normalize(mat3(modelMatrix) * objectNormal).z;`
			);
		shader.fragmentShader =
			`varying float vHeight;\nvarying float vFacing;\n${shader.fragmentShader}`.replace(
				'#include <color_fragment>',
				`#include <color_fragment>
			float down = clamp((4.0 - vHeight) / 8.0, 0.0, 1.0);
			float lit = down < 0.25 ? down / 0.25 : (1.0 - down) / 0.75;
			lit = mix(1.0, lit, pow(clamp(vFacing, 0.0, 1.0), 4.0));
			diffuseColor.rgb *= pow(mix(0.51, 1.0, lit), 2.2);`
			);
	};
}

/**
 * @param {string} name
 * @param {() => void} onload called when what had to load has
 */
export function made(name, onload) {
	const { color, grained, forged, ...settings } = MATERIALS[name];
	const material = new MeshPhysicalMaterial({
		...settings,
		color: grained ? new Color(...GAIN) : resolved(color)
	});
	if (grained) {
		const map = boneTexture(resolved(color), onload);
		material.map = map;
		material.addEventListener('dispose', () => map.dispose());
	}
	if (forged) forge(material);
	return material;
}
