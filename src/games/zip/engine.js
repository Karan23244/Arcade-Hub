import { buildWallSet, coordKey, wallKey } from "./solver.js";
function clonePath(path) {
    return path.map((p) => ({ ...p }));
}
export function sameCoord(a, b) {
    return a.r === b.r && a.c === b.c;
}
export function getStartCoord(level) {
    const start = level.checkpoints.find((c) => c.num === 1) ?? level.checkpoints[0];
    return { r: start.r, c: start.c };
}
export function getCheckpointAt(level, r, c) {
    const found = level.checkpoints.find((cp) => cp.r === r && cp.c === c);
    return found ? found.num : null;
}
export function getMaxCheckpoint(level) {
    return level.checkpoints.reduce((max, cp) => Math.max(max, cp.num), 0);
}
export function nextExpectedCheckpoint(level, path) {
    const visited = new Set(path.map((p) => coordKey(p.r, p.c)));
    const maxCp = getMaxCheckpoint(level);
    for (let num = 1; num <= maxCp; num++) {
        const cp = level.checkpoints.find((c) => c.num === num);
        if (cp && !visited.has(coordKey(cp.r, cp.c))) {
            return num;
        }
    }
    return maxCp + 1;
}
export function isZipWon(level, path) {
    const total = level.size * level.size;
    if (path.length !== total)
        return false;
    const maxCp = getMaxCheckpoint(level);
    const tip = path[path.length - 1];
    return getCheckpointAt(level, tip.r, tip.c) === maxCp && nextExpectedCheckpoint(level, path) === maxCp + 1;
}
export function createZipGame(level) {
    return {
        level,
        path: [getStartCoord(level)],
        history: [],
        status: "playing",
    };
}
export function canStepTo(level, path, target, wallSet = buildWallSet(level.walls)) {
    if (target.r < 0 || target.r >= level.size || target.c < 0 || target.c >= level.size) {
        return { ok: false, reason: "Out of bounds" };
    }
    const tip = path[path.length - 1];
    const dist = Math.abs(tip.r - target.r) + Math.abs(tip.c - target.c);
    if (dist !== 1) {
        return { ok: false, reason: "Move to an adjacent cell" };
    }
    if (wallSet.has(wallKey(tip, target))) {
        return { ok: false, reason: "Blocked by a wall" };
    }
    if (path.some((p) => sameCoord(p, target))) {
        return { ok: false, reason: "Cell already visited" };
    }
    const cp = getCheckpointAt(level, target.r, target.c);
    if (cp !== null) {
        const expected = nextExpectedCheckpoint(level, path);
        if (cp !== expected) {
            return { ok: false, reason: `Visit checkpoint ${expected} first` };
        }
        const maxCp = getMaxCheckpoint(level);
        if (cp === maxCp && path.length + 1 !== level.size * level.size) {
            return { ok: false, reason: "Visit every cell before finishing" };
        }
    }
    return { ok: true };
}
export function stepZip(state, target, pushHistory = true) {
    if (state.status === "won")
        return { state, action: "ignored" };
    const { level, path } = state;
    const tip = path[path.length - 1];
    if (sameCoord(tip, target))
        return { state, action: "ignored" };
    // Backtrack one cell if stepping onto the previous cell
    if (path.length >= 2 && sameCoord(path[path.length - 2], target)) {
        const nextPath = path.slice(0, -1);
        return {
            state: {
                ...state,
                path: nextPath,
                history: pushHistory ? [...state.history, clonePath(path)] : state.history,
                status: "playing",
            },
            action: "backtracked",
        };
    }
    const check = canStepTo(level, path, target);
    if (!check.ok) {
        return { state, action: "blocked", reason: check.reason };
    }
    const nextPath = [...path, { r: target.r, c: target.c }];
    const won = isZipWon(level, nextPath);
    return {
        state: {
            ...state,
            path: nextPath,
            history: pushHistory ? [...state.history, clonePath(path)] : state.history,
            status: won ? "won" : "playing",
        },
        action: "extended",
    };
}
/**
 * Steps cell-by-cell along an orthogonal straight line from the current tip toward `target`.
 */
export function extendZipLine(state, target, pushHistory = true) {
    if (state.status === "won")
        return { state, changed: false };
    const tip = state.path[state.path.length - 1];
    if (sameCoord(tip, target))
        return { state, changed: false };
    const dr = target.r - tip.r;
    const dc = target.c - tip.c;
    // Must be purely horizontal or vertical
    if (dr !== 0 && dc !== 0) {
        return { state, changed: false };
    }
    const stepR = dr === 0 ? 0 : dr > 0 ? 1 : -1;
    const stepC = dc === 0 ? 0 : dc > 0 ? 1 : -1;
    const dist = Math.abs(dr) + Math.abs(dc);
    // If dragging back onto the immediately previous cell
    if (dist === 1 && state.path.length >= 2 && sameCoord(state.path[state.path.length - 2], target)) {
        const res = stepZip(state, target, pushHistory);
        return { state: res.state, changed: res.action === "backtracked" };
    }
    let curState = state;
    let changed = false;
    let blockedReason;
    const initialPath = clonePath(state.path);
    for (let i = 1; i <= dist; i++) {
        const nextCell = { r: tip.r + stepR * i, c: tip.c + stepC * i };
        const res = stepZip(curState, nextCell, false);
        if (res.action === "extended") {
            curState = res.state;
            changed = true;
        }
        else {
            blockedReason = res.reason;
            break;
        }
    }
    if (changed && pushHistory) {
        curState = {
            ...curState,
            history: [...state.history, initialPath],
        };
    }
    return { state: curState, changed, blockedReason };
}
export function rewindZipTo(state, index, pushHistory = true) {
    if (state.status === "won")
        return state;
    if (index < 0 || index >= state.path.length - 1)
        return state;
    return {
        ...state,
        path: state.path.slice(0, index + 1),
        history: pushHistory ? [...state.history, clonePath(state.path)] : state.history,
        status: "playing",
    };
}
export function pushZipSnapshot(state) {
    return {
        ...state,
        history: [...state.history, clonePath(state.path)],
    };
}
export function undoZip(state) {
    if (state.history.length === 0)
        return state;
    const prev = state.history[state.history.length - 1];
    return {
        ...state,
        path: clonePath(prev),
        history: state.history.slice(0, -1),
        status: "playing",
    };
}
export function restartZip(state) {
    return createZipGame(state.level);
}
export function getZipHint(state) {
    if (state.status === "won")
        return null;
    const { path, level } = state;
    const sol = level.solution;
    let prefixLen = 0;
    while (prefixLen < path.length && prefixLen < sol.length && sameCoord(path[prefixLen], sol[prefixLen])) {
        prefixLen++;
    }
    if (prefixLen === path.length && prefixLen < sol.length) {
        return { type: "step", coord: sol[prefixLen] };
    }
    if (prefixLen > 0 && prefixLen < sol.length) {
        return {
            type: "rewind",
            rewindToIndex: prefixLen - 1,
            nextCoord: sol[prefixLen],
        };
    }
    return null;
}
