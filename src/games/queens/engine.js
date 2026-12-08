function cloneBoard(board) {
    return board.map((row) => [...row]);
}
function boardsEqual(a, b) {
    for (let r = 0; r < a.length; r++) {
        for (let c = 0; c < a[r].length; c++) {
            if (a[r][c] !== b[r][c])
                return false;
        }
    }
    return true;
}
export function createEmptyBoard(size) {
    return Array.from({ length: size }, () => Array.from({ length: size }, () => "empty"));
}
export function createQueensGame(level) {
    return {
        level,
        board: createEmptyBoard(level.size),
        history: [],
        status: "playing",
    };
}
export function getQueensCoords(board) {
    const queens = [];
    for (let r = 0; r < board.length; r++) {
        for (let c = 0; c < board[r].length; c++) {
            if (board[r][c] === "queen")
                queens.push({ r, c });
        }
    }
    return queens;
}
export function findConflicts(level, board) {
    const queens = getQueensCoords(board);
    const conflicts = [];
    const conflictingKeys = new Set();
    const byRow = new Map();
    const byCol = new Map();
    const byRegion = new Map();
    for (const q of queens) {
        byRow.set(q.r, [...(byRow.get(q.r) ?? []), q]);
        byCol.set(q.c, [...(byCol.get(q.c) ?? []), q]);
        const reg = level.regions[q.r][q.c];
        byRegion.set(reg, [...(byRegion.get(reg) ?? []), q]);
    }
    for (const group of byRow.values()) {
        if (group.length > 1) {
            conflicts.push({ type: "row", cells: group });
            group.forEach((p) => conflictingKeys.add(`${p.r},${p.c}`));
        }
    }
    for (const group of byCol.values()) {
        if (group.length > 1) {
            conflicts.push({ type: "col", cells: group });
            group.forEach((p) => conflictingKeys.add(`${p.r},${p.c}`));
        }
    }
    for (const group of byRegion.values()) {
        if (group.length > 1) {
            conflicts.push({ type: "region", cells: group });
            group.forEach((p) => conflictingKeys.add(`${p.r},${p.c}`));
        }
    }
    for (let i = 0; i < queens.length; i++) {
        for (let j = i + 1; j < queens.length; j++) {
            const a = queens[i];
            const b = queens[j];
            if (Math.abs(a.r - b.r) <= 1 && Math.abs(a.c - b.c) <= 1) {
                conflicts.push({ type: "adjacent", cells: [a, b] });
                conflictingKeys.add(`${a.r},${a.c}`);
                conflictingKeys.add(`${b.r},${b.c}`);
            }
        }
    }
    let message = null;
    if (conflicts.length > 0) {
        const first = conflicts[0].type;
        if (first === "row")
            message = "Only one queen per row";
        else if (first === "col")
            message = "Only one queen per column";
        else if (first === "region")
            message = "Only one queen per region";
        else
            message = "Queens cannot touch, even diagonally";
    }
    return { conflicts, conflictingKeys, message };
}
export function isQueensWon(level, board) {
    const queens = getQueensCoords(board);
    if (queens.length !== level.size)
        return false;
    return findConflicts(level, board).conflicts.length === 0;
}
function applyAutoX(level, board, r, c) {
    const targetRegion = level.regions[r][c];
    for (let nr = 0; nr < level.size; nr++) {
        for (let nc = 0; nc < level.size; nc++) {
            if (nr === r && nc === c)
                continue;
            if (board[nr][nc] !== "empty")
                continue;
            const sameRow = nr === r;
            const sameCol = nc === c;
            const sameReg = level.regions[nr][nc] === targetRegion;
            const adjacent = Math.abs(nr - r) <= 1 && Math.abs(nc - c) <= 1;
            if (sameRow || sameCol || sameReg || adjacent) {
                board[nr][nc] = "x";
            }
        }
    }
}
export function applyCellMark(state, r, c, mark, autoX = false, pushHistory = true) {
    if (state.status === "won")
        return state;
    if (state.board[r]?.[c] === undefined)
        return state;
    if (state.board[r][c] === mark)
        return state;
    const next = cloneBoard(state.board);
    next[r][c] = mark;
    if (mark === "queen" && autoX) {
        applyAutoX(state.level, next, r, c);
    }
    if (boardsEqual(next, state.board))
        return state;
    return {
        ...state,
        board: next,
        history: pushHistory ? [...state.history, cloneBoard(state.board)] : state.history,
        status: isQueensWon(state.level, next) ? "won" : "playing",
    };
}
export function cycleCell(state, r, c, autoX = false) {
    if (state.status === "won")
        return state;
    const current = state.board[r]?.[c];
    if (!current)
        return state;
    const nextMark = current === "empty" ? "x" : current === "x" ? "queen" : "empty";
    return applyCellMark(state, r, c, nextMark, autoX, true);
}
export function pushQueensSnapshot(state) {
    return {
        ...state,
        history: [...state.history, cloneBoard(state.board)],
    };
}
export function undoQueens(state) {
    if (state.history.length === 0)
        return state;
    const prev = state.history[state.history.length - 1];
    return {
        ...state,
        board: cloneBoard(prev),
        history: state.history.slice(0, -1),
        status: "playing",
    };
}
export function restartQueens(state) {
    return createQueensGame(state.level);
}
export function getQueensHint(state) {
    if (state.status === "won")
        return null;
    const { level, board } = state;
    // First check if any placed queen disagrees with the unique solution
    for (let r = 0; r < level.size; r++) {
        for (let c = 0; c < level.size; c++) {
            if (board[r][c] === "queen" && level.solution[r] !== c) {
                return { type: "remove", r, c };
            }
        }
    }
    // Otherwise place the first missing queen from the unique solution
    for (let r = 0; r < level.size; r++) {
        const targetCol = level.solution[r];
        if (board[r][targetCol] !== "queen") {
            return { type: "place", r, c: targetCol };
        }
    }
    return null;
}
