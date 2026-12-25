import { Matrix4, Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { gearTime, nearness, omegaTime, roll, solidity, turn } from './timeline.js';

const about = (axis, angle) => new Matrix4()[`makeRotation${axis}`](angle);

/** As the scene nests them: outer, inner, then what puts it back */
function stands(t, outerAxis, innerAxis, outer, inner) {
	const at = turn(t, outer, inner);
	return about(outerAxis, at.outer)
		.multiply(about(innerAxis, at.inner))
		.multiply(about(innerAxis, at.back.inner))
		.multiply(about(outerAxis, at.back.outer));
}

const offFrom = (a, b) => Math.max(...a.elements.map((x, i) => Math.abs(x - b.elements[i])));

const GEAR = ['Y', 'X'];
const OMEGA = ['X', 'Y'];
const HALVES = [0, 0.5, 1, 1.5, 2];
const CASES = [
	...HALVES.flatMap((outer) => HALVES.map((inner) => [GEAR, outer, inner])),
	...[0, 1, 2].flatMap((outer) => HALVES.map((inner) => [OMEGA, outer, inner]))
];

describe('turn', () => {
	it.each(CASES)(
		'about %s, %d and %d turns, begins and lands as the logo',
		(axes, outer, inner) => {
			for (const end of [0, 1])
				expect(offFrom(stands(end, ...axes, outer, inner), new Matrix4())).toBeLessThan(1e-9);
		}
	);

	it.each(CASES)('about %s, %d and %d turns, jumps only while edge on', (axes, outer, inner) => {
		const STEPS = 4000;
		let before = stands(0, ...axes, outer, inner);
		for (let i = 1; i <= STEPS; i++) {
			const now = stands(i / STEPS, ...axes, outer, inner);
			if (offFrom(now, before) > 0.5)
				expect(Math.abs(new Vector3(0, 0, 1).transformDirection(now).z)).toBeLessThan(0.02);
			before = now;
		}
	});
});

describe('roll', () => {
	it.each([0, 0.25, 0.5, 1, 2.75])('of %d turns begins and lands as the logo', (turns) => {
		expect(roll(0, turns)).toBeCloseTo(0);
		expect(roll(1, turns)).toBeCloseTo(0);
	});

	it.each([0.25, 0.5, 2.75])('of %d turns is put back by whole teeth', (turns) => {
		const teeth = (roll(0.5, turns) - roll(0.5 - 1e-9, turns)) / (Math.PI / 6);
		expect(teeth).toBeCloseTo(Math.round(teeth), 5);
	});
});

describe('the timeline', () => {
	it('is flat at both ends and solid between', () => {
		expect([0, 0.5, 1].map(solidity)).toEqual([0, 1, 0]);
	});

	it('is seen from afar at both ends and from near between', () => {
		expect([0, 0.5, 1].map(nearness)).toEqual([0, 1, 0]);
	});

	it('brings the camera in and out at one pace', () => {
		const paces = [0, 0.1, 0.2, 0.3, 0.6, 0.7, 0.8, 0.9].map((t) =>
			Math.abs(nearness(t + 0.1) - nearness(t))
		);
		expect(Math.max(...paces) / Math.min(...paces)).toBeLessThan(1.2);
	});

	it('takes both pieces from start to finish', () => {
		expect([gearTime(0), gearTime(1), omegaTime(0), omegaTime(1)]).toEqual([0, 1, 0, 1]);
	});
});
