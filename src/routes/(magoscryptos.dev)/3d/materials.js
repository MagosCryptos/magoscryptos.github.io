// MeshPhysicalMaterial settings. A colour is a design token (app.css) or a value
export const MATERIALS = {
	Bone: { color: '--color-bone', metalness: 0, roughness: 0.55, clearcoat: 0 },
	Brass: { color: '#c9963f', metalness: 1, roughness: 0.28, clearcoat: 0 },
	Iron: { color: '--color-iron', metalness: 1, roughness: 0.5, clearcoat: 0 },
	Obsidian: { color: '--color-eigengrau', metalness: 0.1, roughness: 0.15, clearcoat: 1 }
};

/**
 * The colour a token stands for on the page now, in words three.js takes
 * @param {string} color
 */
export const resolved = (color) =>
	color.startsWith('--')
		? getComputedStyle(document.documentElement).getPropertyValue(color).trim()
		: color;

/** @param {string} name */
export const made = (name) => ({ ...MATERIALS[name], color: resolved(MATERIALS[name].color) });
