export type Direction = 'up' | 'down';

/** Swaps the matching item with its neighbour; the caller renumbers `sort_order` from the new positions. */
export function moveItem<T>(items: T[], isTarget: (item: T) => boolean, direction: Direction): T[] {
    const moved = [...items];
    const index = moved.findIndex(isTarget);
    if (index === -1) return moved;

    const neighbour = direction === 'up' ? index - 1 : index + 1;
    if (neighbour < 0 || neighbour >= moved.length) return moved;

    [moved[index], moved[neighbour]] = [moved[neighbour], moved[index]];
    return moved;
}

/** Like {@link moveItem}, but the item only trades places with the next item in its own lane. */
export function moveWithinLane<T>(
    items: T[],
    isTarget: (item: T) => boolean,
    sameLane: (item: T) => boolean,
    direction: Direction,
): T[] {
    const moved = [...items];
    const lane = moved.flatMap((item, index) => (sameLane(item) ? [index] : []));
    const at = lane.findIndex((index) => isTarget(moved[index]));
    if (at === -1) return moved;

    const neighbour = direction === 'up' ? at - 1 : at + 1;
    if (neighbour < 0 || neighbour >= lane.length) return moved;

    const [a, b] = [lane[at], lane[neighbour]];
    [moved[a], moved[b]] = [moved[b], moved[a]];
    return moved;
}
