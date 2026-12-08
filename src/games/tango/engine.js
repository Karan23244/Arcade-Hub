function cloneBoard(board) {
    return board.map((row) => [...row]);
}
export function isGivenCell(level, r, c) {
    return level.givens[r]?.[c] !== null && level.givens[r]?.[c] !== undefined;
}
export function createTangoGame(level) {
    return {
        level,
        board: cloneBoard(level.givens),
        history: [],
        status: "playing",
    };
}
export function findTangoConflicts(level, board) {
    const { size, edges } = level;
    const half = size / 2;
    const conflicts = [];
    const conflictingCells = new Set();
    const conflictingEdges = new Set();
    // 1. No more than 2 identical consecutive symbols horizontally or vertically
    for (let r = 0; r < size; r++) {
        for (let c = 0; c <= size - 3; c++) {
            const v = board[r][c];
            if (v !== null && board[r][c + 1] === v && board[r][c + 2] === v) {
                const cells = [
                    { r, c },
                    { r, c: c + 1 },
                    { r, c: c + 2 },
                ];
                conflicts.push({ type: "three-in-row", cells });
                cells.forEach((p) => conflictingCells.add(`${p.r},${p.c}`));
            }
        }
    }
    for (let c = 0; c < size; c++) {
        for (let r = 0; r <= size - 3; r++) {
            const v = board[r][c];
            if (v !== null && board[r + 1][c] === v && board[r + 2][c] === v) {
                const cells = [
                    { r, c },
                    { r: r + 1, c },
                    { r: r + 2, c },
                ];
                conflicts.push({ type: "three-in-row", cells });
                cells.forEach((p) => conflictingCells.add(`${p.r},${p.c}`));
            }
        }
    }
    // 2. Balance: at most N/2 suns and N/2 moons per row & column
    for (let r = 0; r < size; r++) {
        const suns = [];
        const moons = [];
        for (let c = 0; c < size; c++) {
            if (board[r][c] === "sun")
                suns.push({ r, c });
            else if (board[r][c] === "moon")
                moons.push({ r, c });
        }
        if (suns.length > half) {
            conflicts.push({ type: "balance", cells: suns });
            suns.forEach((p) => conflictingCells.add(`${p.r},${p.c}`));
        }
        if (moons.length > half) {
            conflicts.push({ type: "balance", cells: moons });
            moons.forEach((p) => conflictingCells.add(`${p.r},${p.c}`));
        }
    }
    for (let c = 0; c < size; c++) {
        const suns = [];
        const moons = [];
        for (let r = 0; r < size; r++) {
            if (board[r][c] === "sun")
                suns.push({ r, c });
            else if (board[r][c] === "moon")
                moons.push({ r, c });
        }
        if (suns.length > half) {
            conflicts.push({ type: "balance", cells: suns });
            suns.forEach((p) => conflictingCells.add(`${p.r},${p.c}`));
        }
        if (moons.length > half) {
            conflicts.push({ type: "balance", cells: moons });
            moons.forEach((p) => conflictingCells.add(`${p.r},${p.c}`));
        }
    }
    // 3. Edge constraints (= and ×)
    edges.forEach((edge, idx) => {
        const va = board[edge.a.r][edge.a.c];
        const vb = board[edge.b.r][edge.b.c];
        if (va === null || vb === null)
            return;
        if (edge.type === "eq" && va !== vb) {
            conflicts.push({ type: "edge-eq", cells: [edge.a, edge.b], edgeIndex: idx });
            conflictingEdges.add(idx);
            conflictingCells.add(`${edge.a.r},${edge.a.c}`);
            conflictingCells.add(`${edge.b.r},${edge.b.c}`);
        }
        else if (edge.type === "diff" && va === vb) {
            conflicts.push({ type: "edge-diff", cells: [edge.a, edge.b], edgeIndex: idx });
            conflictingEdges.add(idx);
            conflictingCells.add(`${edge.a.r},${edge.a.c}`);
            conflictingCells.add(`${edge.b.r},${edge.b.c}`);
        }
    });
    let message = null;
    if (conflicts.length > 0) {
        const first = conflicts[0].type;
        if (first === "three-in-row")
            message = "No more than 2 identical symbols in a row";
        else if (first === "balance")
            message = `Each row & column needs ${half} Suns and ${half} Moons`;
        else if (first === "edge-eq")
            message = "Cells separated by = must match";
        else
            message = "Cells separated by × must be opposite";
    }
    return { conflicts, conflictingCells, conflictingEdges, message };
}
export function isTangoWon(level, board) {
    for (let r = 0; r < level.size; r++) {
        for (let c = 0; c < level.size; c++) {
            if (board[r][c] === null)
                return false;
        }
    }
    return findTangoConflicts(level, board).conflicts.length === 0;
}
export function cycleTangoCell(state, r, c) {
    if (state.status === "won")
        return state;
    if (isGivenCell(state.level, r, c))
        return state;
    const cur = state.board[r]?.[c];
    if (cur === undefined)
        return state;
    const nextVal = cur === null ? "sun" : cur === "sun" ? "moon" : null;
    const nextBoard = cloneBoard(state.board);
    nextBoard[r][c] = nextVal;
    return {
        ...state,
        board: nextBoard,
        history: [...state.history, cloneBoard(state.board)],
        status: isTangoWon(state.level, nextBoard) ? "won" : "playing",
    };
}
export function undoTango(state) {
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
export function restartTango(state) {
    return createTangoGame(state.level);
}
export function getTangoHint(state) {
    if (state.status === "won")
        return null;
    const { level, board } = state;
    // Check if any player-placed cell conflicts with the unique solution
    for (let r = 0; r < level.size; r++) {
        for (let c = 0; c < level.size; c++) {
            const val = board[r][c];
            if (val !== null && val !== level.solution[r][c]) {
                return { type: "fix", r, c, symbol: level.solution[r][c] };
            }
        }
    }
    // Suggest the first empty cell
    for (let r = 0; r < level.size; r++) {
        for (let c = 0; c < level.size; c++) {
            if (board[r][c] === null) {
                return { type: "place", r, c, symbol: level.solution[r][c] };
            }
        }
    }
    return null;
}
export function countFilledTangoCells(board) {
    let count = 0;
    for (const row of board) {
        for (const cell of row) {
            if (cell !== null)
                count++;
        }
    }
    return count;
}
