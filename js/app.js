document.addEventListener("DOMContentLoaded", initializeApp);

function initializeApp() {
    initializeBlockly();
    bindControlEvents();
    showMainMenu();
}

function bindControlEvents() {
    document.getElementById("run-button").addEventListener("click", runGame);
    document.getElementById("reset-button").addEventListener("click", resetGame);
    document.getElementById("hint-button").addEventListener("click", showCurrentHint);
    document.getElementById("back-to-levels-button").addEventListener("click", returnToCurrentSubMenu);
    document.getElementById("menu-button").addEventListener("click", showMainMenu);
    document.getElementById("next-level-button").addEventListener("click", goToNextLevel);
}

function returnToCurrentSubMenu() {
    const idx = GAME_STATE.currentLevelIndex;

    let topicName = "Translasi";
    let startIndex = 0;

    if (idx >= 5 && idx < 10) {
        topicName = "Refleksi";
        startIndex = 5;
    } else if (idx >= 10 && idx < 15) {
        topicName = "Rotasi";
        startIndex = 10;
    } else if (idx >= 15 && idx < 20) {
        topicName = "Dilatasi";
        startIndex = 15;
    }

    document.getElementById("game-container").classList.add("hidden");
    document.getElementById("level-menu").classList.remove("hidden");

    showSubMenu(topicName, startIndex);
}

function goToNextLevel() {
    const nextIndex = GAME_STATE.currentLevelIndex + 1;
    // Hanya lanjut jika masih dalam 5 level di materi yang sama (0-4, 5-9, 10-14, 15-19)
    const isSameTopic = Math.floor(GAME_STATE.currentLevelIndex / 5) === Math.floor(nextIndex / 5);

    if (isSameTopic && LEVELS[nextIndex]) {
        startLevel(nextIndex);
    } else {
        returnToCurrentSubMenu();
    }
}

function updateOverallProgress() {
    const totalLevels = 20;
    let totalDone = 0;

    for (let i = 0; i < totalLevels; i++) {
        if (isLevelCompleted(i)) {
            totalDone++;
        }
    }

    const percent = Math.round((totalDone / totalLevels) * 100);
    const textEl = document.getElementById("overall-progress-text");
    const fillEl = document.getElementById("overall-progress-fill");

    if (textEl) {
        textEl.textContent = `${totalDone} / ${totalLevels} Level (${percent}%)`;
    }
    if (fillEl) {
        fillEl.style.width = `${percent}%`;
    }
}

function removeSubmenuBackButton() {
    const oldBack = document.getElementById("submenu-back-wrapper");
    if (oldBack) {
        oldBack.remove();
    }
}

function showMainMenu() {
    const menuTitle = document.getElementById("menu-title");
    const menuSubtitle = document.getElementById("menu-subtitle");
    const overallBox = document.getElementById("overall-progress");
    const levelList = document.getElementById("level-list");

    removeSubmenuBackButton();

    document.getElementById("game-container").classList.add("hidden");
    document.getElementById("level-menu").classList.remove("hidden");

    menuTitle.textContent = "Pilih Pertemuan Batik";
    if (menuSubtitle) {
        menuSubtitle.textContent =
            "Pilih materi transformasi geometri dan selesaikan semua polanya!";
    }
    if (overallBox) {
        overallBox.classList.remove("hidden");
    }

    updateOverallProgress();

    levelList.className = "level-list menu-grid-2";
    levelList.innerHTML = "";

    const topics = [
        {
            icon: "➡️",
            name: "Pertemuan 1: Translasi",
            label: "Translasi",
            desc: "Menggeser posisi motif batik pada bidang Kartesius.",
            start: 0
        },
        {
            icon: "🪞",
            name: "Pertemuan 2: Refleksi",
            label: "Refleksi",
            desc: "Mencerminkan motif terhadap sumbu X, Y, dan garis.",
            start: 5
        },
        {
            icon: "🔄",
            name: "Pertemuan 3: Rotasi",
            label: "Rotasi",
            desc: "Memutar motif sebesar 90°, 180°, dan 270°.",
            start: 10
        },
        {
            icon: "🔍",
            name: "Pertemuan 4: Dilatasi",
            label: "Dilatasi",
            desc: "Memperbesar atau memperkecil ukuran motif batik.",
            start: 15
        }
    ];

    topics.forEach((topic) => {
        let doneCount = 0;
        for (let i = 0; i < 5; i++) {
            if (isLevelCompleted(topic.start + i)) {
                doneCount++;
            }
        }
        const percent = (doneCount / 5) * 100;
        const isDone = doneCount === 5;

        const card = document.createElement("button");
        card.className = `topic-card ${isDone ? "completed" : ""}`;
        card.innerHTML = `
            <div class="topic-card-top">
                <span class="topic-icon">${topic.icon}</span>
                <span class="topic-badge ${isDone ? "done" : ""}">
                    ${isDone ? "Selesai ✅" : `${doneCount}/5`}
                </span>
            </div>
            <div class="topic-title">${topic.name}</div>
            <div class="topic-desc">${topic.desc}</div>
            <div class="topic-progress-track">
                <div class="topic-progress-fill" style="width: ${percent}%"></div>
            </div>
        `;
        card.addEventListener("click", () => showSubMenu(topic.label, topic.start));
        levelList.appendChild(card);
    });
}

function showSubMenu(topicName, startIndex) {
    const menuTitle = document.getElementById("menu-title");
    const menuSubtitle = document.getElementById("menu-subtitle");
    const overallBox = document.getElementById("overall-progress");
    const levelList = document.getElementById("level-list");

    removeSubmenuBackButton();

    menuTitle.textContent = `Materi ${topicName} — Pilih Level`;
    if (menuSubtitle) {
        menuSubtitle.textContent =
            "Pilih salah satu tantangan di bawah untuk mulai merancang pola batik.";
    }
    if (overallBox) {
        overallBox.classList.add("hidden");
    }

    levelList.className = "level-list level-grid";
    levelList.innerHTML = "";

    for (let i = 0; i < 5; i++) {
        const levelIndex = startIndex + i;
        const levelData = LEVELS[levelIndex];
        const done = isLevelCompleted(levelIndex);

        const rawTitle = levelData?.title || `Level ${i + 1}`;
        const cleanTitle = rawTitle.replace(/^Level\s*\d+\s*:\s*/i, "");
        const desc = levelData?.instruction || "Susun blok transformasi sesuai pola target.";
        const numText = String(i + 1).padStart(2, "0");

        const card = document.createElement("button");
        card.className = `level-card ${done ? "completed" : ""}`;
        card.innerHTML = `
            <div class="level-card-top">
                <span class="level-number">${numText}</span>
                <span class="level-badge ${done ? "done" : ""}">
                    ${done ? "Selesai ✅" : "Belum"}
                </span>
            </div>
            <div class="level-card-title">${cleanTitle}</div>
            <div class="level-card-desc">${desc}</div>
            <div class="level-card-cta">${done ? "Mainkan Ulang →" : "Mulai Tantangan →"}</div>
        `;
        card.addEventListener("click", () => startLevel(levelIndex));
        levelList.appendChild(card);
    }

    const backWrapper = document.createElement("div");
    backWrapper.id = "submenu-back-wrapper";
    backWrapper.className = "submenu-back-wrapper";

    const backBtn = document.createElement("button");
    backBtn.className = "back-menu-button";
    backBtn.textContent = "← Kembali ke Menu Utama";
    backBtn.addEventListener("click", showMainMenu);

    backWrapper.appendChild(backBtn);
    document.getElementById("level-menu").appendChild(backWrapper);
}

function createMenuButton(text, clickHandler, isCompleted = false) {
    const levelList = document.getElementById("level-list");
    const button = document.createElement("button");

    button.className = "level-button";
    if (isCompleted) {
        button.classList.add("completed");
    }
    button.textContent = text;
    button.addEventListener("click", clickHandler);

    levelList.appendChild(button);
}

function startLevel(levelIndex) {
    removeSubmenuBackButton();

    document.getElementById("level-menu").classList.add("hidden");
    document.getElementById("game-container").classList.remove("hidden");

    loadLevel(levelIndex);

    setTimeout(() => {
        if (workspace) {
            Blockly.svgResize(workspace);
        }
    }, 0);
}