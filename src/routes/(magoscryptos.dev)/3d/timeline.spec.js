import { describe, expect, it } from 'vitest';
import { pose } from './timeline.js';

const TURN = Math.PI * 2;
const offWhole = (angle) => Math.abs(angle - Math.round(angle / TURN) * TURN);

describe('pose', () => {
	it.each([0, 1])('is the flat logo at %d', (end) => {
		const { solid, tumble, spin } = pose(end);
		expect(solid).toBe(0);
		expect(offWhole(tumble)).toBeCloseTo(0);
		expect(offWhole(spin)).toBeCloseTo(0);
	});

	it('is solid while it turns', () => {
		expect(pose(0.5).solid).toBe(1);
	});
});
