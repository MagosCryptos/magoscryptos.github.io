export const TEETH = 12;

/**
 * Which way up the gear is, clockwise, on its way from one step to the next
 * @param {number} from the tooth it stood at
 * @param {number} teeth how many it steps by
 * @param {number} turned how far through the step it is, 0 to 1
 */
export const angle = (from, teeth, turned) => (-(from + teeth * turned) * Math.PI * 2) / TEETH;

/** @param {number} from @param {number} teeth */
export const next = (from, teeth) => (from + teeth) % TEETH;
