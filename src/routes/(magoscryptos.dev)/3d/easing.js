/** @param {number} t @param {number} from @param {number} to */
export const within = (t, from, to) => Math.min(Math.max((t - from) / (to - from), 0), 1);

/** @param {number} t */
export const smooth = (t) => t * t * (3 - 2 * t);

/**
 * How far round a piece is: it draws back before it goes, whips through the middle,
 * and passes its mark before it settles
 * @param {number} t
 * @param {number} pull how far it draws back and passes, 0 not at all
 */
export function swing(t, pull) {
	const x = 2 * t;
	return t < 0.5
		? (x * x * ((pull + 1) * x - pull)) / 2
		: ((x - 2) ** 2 * ((pull + 1) * (x - 2) + pull) + 2) / 2;
}

/**
 * How much of the perspective there is: none at either end, all of it halfway, and a
 * straight line between. Given how far round a piece is instead of the time, it is eased
 * as the piece is, and grows as well when that draws back or passes its mark
 * @param {number} t
 */
export const depth = (t) => Math.abs(1 - Math.abs(2 * t - 1));
