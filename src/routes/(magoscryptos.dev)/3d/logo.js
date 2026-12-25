import { ExtrudeGeometry, Triangle, Vector3 } from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { GEAR, OMEGA } from '#lib/logo-paths.js';

const BOX = 800; // the logo's, 8 units across in the scene

/** @param {string} d */
const shapesOf = (d) =>
	new SVGLoader()
		.parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`)
		.paths.flatMap((path) => path.toShapes());
const gearShapes = shapesOf(GEAR);
const omegaShapes = shapesOf(OMEGA);

/**
 * Smoothing leans the edges of the flat front and back into the bevel, which
 * streaks their long triangles: they face straight out again
 * @param {import('three').BufferGeometry} geometry
 */
function flattenCaps(geometry) {
	const { position, normal } = geometry.attributes;
	const triangle = new Triangle();
	const facing = new Vector3();
	for (let i = 0; i < position.count; i += 3) {
		triangle.setFromAttributeAndIndices(position, i, i + 1, i + 2);
		triangle.getNormal(facing);
		if (Math.abs(facing.z) < 0.9999) continue;
		for (let corner = i; corner < i + 3; corner++) normal.setXYZ(corner, 0, 0, facing.z);
	}
}

/**
 * @param {import('three').Shape[]} shapes
 * @param {number} depth
 * @param {number} edge
 */
function extrude(shapes, depth, edge) {
	const geometry = new ExtrudeGeometry(shapes, {
		depth: depth * 100,
		curveSegments: 32,
		bevelEnabled: edge > 0,
		bevelThickness: edge * 100,
		bevelSize: edge * 100,
		// Inwards, so a bevel takes nothing from the gaps between the teeth
		bevelOffset: -edge * 100,
		bevelSegments: 4
	});
	geometry.translate(-BOX / 2, -BOX / 2, -depth * 50);
	// Half a turn about x, not a flip of y, which would turn the faces inside out
	geometry.rotateX(Math.PI);
	geometry.scale(0.01, 0.01, 0.01);
	const smooth = toCreasedNormals(geometry, 0.5);
	if (smooth !== geometry) geometry.dispose();
	flattenCaps(smooth);
	return smooth;
}

/** @param {number} depth @param {number} edge the bevel */
export const gearOf = (depth, edge) => extrude(gearShapes, depth, edge);

/** @param {number} depth @param {number} edge the bevel */
export const omegaOf = (depth, edge) => extrude(omegaShapes, depth, edge);
