function loadLevel(levelIndex) {
    const levelSource = LEVELS[levelIndex];

    if (!levelSource) {
        throw new Error(
            `Level dengan indeks ${levelIndex} tidak ditemukan.`
        );
    }

    const level =
        typeof levelSource === "function"
            ? levelSource()
            : levelSource;

    if (!level) {
        throw new Error("Level gagal dibuat.");
    }

    GAME_STATE.currentLevelIndex = levelIndex;
    GAME_STATE.currentLevel = level;

    GAME_STATE.cursor = cloneStamp(
        level.startCursor || { x: 0, y: 0, angle: 0, scale: 1 }
    );
    GAME_STATE.stamps = [];
    GAME_STATE.targetStamps = (level.targetStamps || []).map(cloneStamp);

    updateLevelInformation(level);
    updateBlocklyToolbox(level.allowedBlocks || []);
    clearBlocklyWorkspace();
    renderGame();

    document.getElementById("message").textContent = "";

    // Sembunyikan tombol "Level Berikutnya" saat level baru dimuat atau di-reset
    const nextLevelButton = document.getElementById("next-level-button");
    if (nextLevelButton) {
        nextLevelButton.classList.add("hidden");
    }
}

function updateLevelInformation(level) {
    document.getElementById("level-title").textContent =
        level.title || "Studio Batik";

    document.getElementById("level-instruction").textContent =
        level.instruction || "";
}

function showCurrentHint() {
    const level = GAME_STATE.currentLevel;

    if (!level || !level.hints || level.hints.length === 0) {
        document.getElementById("message").textContent =
            "Petunjuk tidak tersedia pada level ini.";
        return;
    }

    const randomIndex = Math.floor(
        Math.random() * level.hints.length
    );

    document.getElementById("message").textContent =
        level.hints[randomIndex];
}