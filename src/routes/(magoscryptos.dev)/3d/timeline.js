// The logo showing off: flat, a gyroscope's turn, flat again. Everything is worked
// out from how far along it is (0 to 1), so it can be scrubbed, and both ends are
// the logo exactly
const TURN = Math.PI * 2;

/** @param {number} t @param {number} from @param {number} to */
const within = (t, from, to) => Math.min(Math.max((t - from) / (to - from), 0), 1);

/** @param {number} t */
const smooth = (t) => t * t * (3 - 2 * t);

/** Draws back before it goes, and passes its mark before it stops @param {number} t */
function swing(t) {
	const pull = 0.9;
	const x = 2 * t;
	return t < 0.5
		? (x * x * ((pull + 1) * x - pull)) / 2
		: ((x - 2) ** 2 * ((pull + 1) * (x - 2) + pull) + 2) / 2;
}

/** @param {number} t */
export function pose(t) {
	const gear = swing(within(t, 0, 0.94));
	// The omega follows the gear, and is the last to land
	const omega = swing(within(t, 0.06, 1));
	return {
		/** 0 the flat logo, 1 a solid thing */
		solid: smooth(within(t, 0, 0.16)) * (1 - smooth(within(t, 0.84, 1))),
		/** One whole turn each, the least that lands as it began. The gear about x, which carries the omega */
		tumble: gear * TURN,
		/** The omega about y, inside the gear */
		spin: omega * TURN
	};
}
