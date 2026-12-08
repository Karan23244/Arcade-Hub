import { DIR_VECTOR, head, headDirection } from "./arrow.js";
const key = (c) => `${c.x},${c.y}`;
export function occupiedCells(arrows) {
    const map = new Map();
    for (const a of arrows) {
        if (a.status !== "active")
            continue;
        for (const c of a.cells)
            map.set(key(c), a.id);
    }
    return map;
}
// every cell from just past the head to the board edge
export function escapePath(arrow, cols, rows) {
    const v = DIR_VECTOR[headDirection(arrow)];
    const path = [];
    let { x, y } = head(arrow);
    for (;;) {
        x += v.x;
        y += v.y;
        if (x < 0 || y < 0 || x >= cols || y >= rows)
            return path;
        path.push({ x, y });
    }
}
// id of the first active arrow in the way, or null if the way out is clear
export function findBlocker(arrow, arrows, cols, rows) {
    const occupied = occupiedCells(arrows);
    for (const c of escapePath(arrow, cols, rows)) {
        const id = occupied.get(key(c));
        if (id)
            return id;
    }
    return null;
}
export function canEscape(arrow, arrows, cols, rows) {
    return arrow.status === "active" && findBlocker(arrow, arrows, cols, rows) === null;
}
export function allEscaped(arrows) {
    return arrows.every((a) => a.status === "escaped");
}
