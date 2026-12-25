import { Matrix4, Vector3 } from 'three';
import { describe, expect, it } from 'vitest';
import { closed, depth, gearTime, omegaTime, roll, swing, turn } from './timeline.js';

const about = (axis, angle) => new Matrix4()[`makeRotation${axis}`](angle);

/** As the scene nests them: outer, inner, then what puts it back */
function stands(t, outerAxis, innerAxis, outer, inner) {
	const at = turn(swing(t, 1.8), outer, inner);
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

describe('swing', () => {
	it.each([0, 1.8, 3])('with a pull of %d starts and stops on its mark', (pull) => {
		expect(swing(0, pull)).toBeCloseTo(0);
		expect(swing(0.5, pull)).toBeCloseTo(0.5);
		expect(swing(1, pull)).toBe(1);
	});

	it('draws back and passes its mark only when pulled', () => {
		expect(swing(0.2, 1.8)).toBeLessThan(0);
		expect(swing(0.8, 1.8)).toBeGreaterThan(1);
		expect(swing(0.2, 0)).toBeGreaterThan(0);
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
	it('closes the gap while the pieces turn', () => {
		expect([0, 0.5, 1].map(closed)).toEqual([0, 1, 0]);
	});

	it('has perspective in a straight line, up to halfway and back', () => {
		const at = [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1];
		expect(at.map(depth)).toEqual([0, 0.25, 0.5, 0.75, 1, 0.75, 0.5, 0.25, 0]);
	});

	it('takes both pieces from start to finish', () => {
		expect([gearTime(0), gearTime(1), omegaTime(0), omegaTime(1)]).toEqual([0, 1, 0, 1]);
	});
});
