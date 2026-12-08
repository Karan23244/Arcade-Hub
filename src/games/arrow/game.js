import { allEscaped, canEscape } from "./board.js";
export const DEFAULT_CONFIG = { maxMistakes: 3 };
export function createGame(level, config = DEFAULT_CONFIG) {
    return { level, config, escaped: [], mistakes: 0, history: [], status: "playing" };
}
// level arrows with status derived from the escaped list
export function currentArrows(state) {
    const gone = new Set(state.escaped);
    return state.level.arrows.map((a) => ({ ...a, status: gone.has(a.id) ? "escaped" : "active" }));
}
export function arrowsLeft(state) {
    return state.level.arrows.length - state.escaped.length;
}
export function livesLeft(state) {
    const max = state.config.maxMistakes;
    return max === null ? null : Math.max(0, max - state.mistakes);
}
export function tapArrow(state, id) {
    if (state.status !== "playing")
        return { state, outcome: "ignored" };
    const arrows = currentArrows(state);
    const arrow = arrows.find((a) => a.id === id);
    if (!arrow || arrow.status !== "active")
        return { state, outcome: "ignored" };
    const { cols, rows } = state.level;
    if (canEscape(arrow, arrows, cols, rows)) {
        const escaped = [...state.escaped, id];
        const won = escaped.length === state.level.arrows.length;
        return {
            outcome: "escaped",
            state: {
                ...state,
                escaped,
                history: [...state.history, { escaped: state.escaped }],
                status: won ? "won" : "playing",
            },
        };
    }
    const mistakes = state.mistakes + 1;
    const max = state.config.maxMistakes;
    const lost = max !== null && mistakes >= max;
    return {
        outcome: "blocked",
        state: { ...state, mistakes, status: lost ? "lost" : "playing" },
    };
}
// undo only rewinds escapes; mistakes already made stay counted
export function undo(state) {
    if (state.status !== "playing" || state.history.length === 0)
        return state;
    const prev = state.history[state.history.length - 1];
    return { ...state, escaped: prev.escaped, history: state.history.slice(0, -1) };
}
export function canUndo(state) {
    return state.status === "playing" && state.history.length > 0;
}
export function restart(state) {
    return createGame(state.level, state.config);
}
export function findHint(state) {
    if (state.status !== "playing")
        return null;
    const arrows = currentArrows(state);
    const { cols, rows } = state.level;
    return arrows.find((a) => canEscape(a, arrows, cols, rows))?.id ?? null;
}
export { allEscaped };
