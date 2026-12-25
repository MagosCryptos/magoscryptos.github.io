import { describe, expect, it } from 'vitest';
import { angle, next, TEETH } from './cog.js';

describe('a step', () => {
	it.each([1, 2, 5, 12])('of %d teeth ends where the next begins', (teeth) => {
		for (let from = 0; from < TEETH; from++) {
			const gap = angle(from, teeth, 1) - angle(next(from, teeth), teeth, 0);
			expect(Math.cos(gap)).toBeCloseTo(1);
		}
	});

	it('is one tooth of twelve, clockwise', () => {
		expect(angle(0, 1, 1)).toBeCloseTo(-Math.PI / 6);
	});

	it('brings the gear home after a round', () => {
		let at = 0;
		for (let i = 0; i < TEETH; i++) at = next(at, 1);
		expect(at).toBe(0);
	});
});
