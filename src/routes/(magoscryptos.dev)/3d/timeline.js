// The logo showing off: seen flat, a gyroscope's turn, seen flat again. Everything is worked
// out from how far along it is (0 to 1), so it can be scrubbed, and both ends are
// the logo exactly
const TURN = Math.PI * 2;

/** @param {number} t @param {number} from @param {number} to */
const within = (t, from, to) => Math.min(Math.max((t - from) / (to - from), 0), 1);

/** @param {number} t */
const smooth = (t) => t * t * (3 - 2 * t);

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

/** The omega follows the gear, and is the last to land @param {number} t */
export const gearTime = (t) => within(t, 0, 0.94);

/** @param {number} t */
export const omegaTime = (t) => within(t, 0.06, 1);

/**
 * A piece turning about two axes at once, the inner carried round by the outer.
 *
 * After half turns it can stand turned over, which looks the same but for a hair: the
 * gear any way up, the omega only from behind. So the last time it is edge on, when
 * neither of its faces can be seen, it is put back (`back`) by all it will have
 * turned, and lands as it began
 * @param {number} turned how far round it is, 0 to 1
 * @param {number} outer turns, a multiple of a half
 * @param {number} inner turns, a multiple of a half
 */
export function turn(turned, outer, inner) {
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
 * the same but for a hair: it is put back halfway, in full flight, when a hair can't be seen
 * @param {number} turned how far round it is, 0 to 1
 * @param {number} turns a multiple of a quarter
 */
export const roll = (turned, turns) => ((turned < 0.5 ? 0 : turns) - turned * turns) * TURN;

/** How far the gap between the pieces is closed, so they turn as one @param {number} t */
export const closed = (t) => smooth(within(t, 0, 0.16)) * (1 - smooth(within(t, 0.84, 1)));

/**
 * How much of the perspective there is: none at either end, all of it halfway, and a
 * straight line between, with no easing
 * @param {number} t
 */
export const depth = (t) => 1 - Math.abs(2 * t - 1);
