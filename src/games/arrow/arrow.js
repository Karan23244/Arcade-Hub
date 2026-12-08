export const DIR_VECTOR = {
    up: { x: 0, y: -1 },
    down: { x: 0, y: 1 },
    left: { x: -1, y: 0 },
    right: { x: 1, y: 0 },
};
export function head(arrow) {
    return arrow.cells[arrow.cells.length - 1];
}
// head points the way the last segment goes
export function headDirection(arrow) {
    const a = arrow.cells[arrow.cells.length - 2];
    const b = head(arrow);
    if (b.x > a.x)
        return "right";
    if (b.x < a.x)
        return "left";
    return b.y > a.y ? "down" : "up";
}
