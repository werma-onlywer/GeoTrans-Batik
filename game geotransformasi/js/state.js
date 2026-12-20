const GAME_STATE = {
    currentLevelIndex: 0,
    currentLevel: null,
    cursor: { x: 0, y: 0, angle: 0, scale: 1, color: "#16a34a" },
    stamps: [],
    targetStamps: [],
    isRunning: false,
    completedLevels: []
};

function cloneStamp(s) {
    return {
        x: s.x,
        y: s.y,
        angle: s.angle ?? 0,
        scale: s.scale ?? 1,
        color: s.color
    };
}

function markLevelCompleted(levelIndex) {
    if (!GAME_STATE.completedLevels.includes(levelIndex)) {
        GAME_STATE.completedLevels.push(levelIndex);
    }
}

function isLevelCompleted(levelIndex) {
    return GAME_STATE.completedLevels.includes(levelIndex);
}