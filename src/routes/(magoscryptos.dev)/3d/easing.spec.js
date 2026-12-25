import { describe, expect, it } from 'vitest';
import { depth, swing } from './easing.js';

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

describe('depth', () => {
	it('has perspective in a straight line, up to halfway and back', () => {
		const at = [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1];
		expect(at.map(depth)).toEqual([0, 0.25, 0.5, 0.75, 1, 0.75, 0.5, 0.25, 0]);
	});

	it('has perspective beyond either end too, for a piece that swings past', () => {
		expect(depth(-0.05)).toBeCloseTo(0.1);
		expect(depth(1.05)).toBeCloseTo(0.1);
	});
});
