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

/**
 * A piece turning about two axes at once, the inner carried round by the outer.
 *
 * After half turns it can stand turned over, which looks the same but for a hair: the
 * gear any way up, the omega only from behind. So the last time it is edge on, when
 * neither of its faces can be seen, it is put back (`back`) by all it will have
 * turned, and lands as it began
 * @param {number} t
 * @param {number} outer turns, a multiple of a half
 * @param {number} inner turns, a multiple of a half
 */
export function turn(t, outer, inner) {
	const turned = swing(t);
	const edge = inner || outer;
	const back = (edge - turned * edge) * TURN < Math.PI / 2;
	return {
		outer: turned * outer * TURN,
		inner: turned * inner * TURN,
		back: { outer: back ? -outer * TURN : 0, inner: back ? -inner * TURN : 0 }
	};
}

/**
 * The gear about its own axle, clockwise. A quarter turn is three teeth, which looks
 * the same but for a hair: it is put back at its fastest, when a hair can't be seen
 * @param {number} t
 * @param {number} turns a multiple of a quarter
 */
export const roll = (t, turns) => ((t < 0.5 ? 0 : turns) - swing(t) * turns) * TURN;

/** 0 the flat logo, 1 a solid thing @param {number} t */
export const solidity = (t) => smooth(within(t, 0, 0.16)) * (1 - smooth(within(t, 0.84, 1)));

/**
 * How near the camera is: 0 so far off that nothing has sides, 1 as near as it comes.
 * It is on its way from first to last, at one pace, but for a soft turn halfway
 * @param {number} t
 */
export function nearness(t) {
	const soft = 0.15;
	const far = Math.hypot(1, soft);
	return (far - Math.hypot(2 * t - 1, soft)) / (far - soft);
}

/** The omega follows the gear, and is the last to land @param {number} t */
export const gearTime = (t) => within(t, 0, 0.94);

/** @param {number} t */
export const omegaTime = (t) => within(t, 0.06, 1);
