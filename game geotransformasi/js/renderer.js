const canvas = document.getElementById("coordinate-canvas");
const context = canvas.getContext("2d");

function renderGame() {
    clearCanvas();

    drawCoordinateGrid();

    drawReflectionLine();

    const motif = GAME_STATE.currentLevel?.motifType || "kawung";

    // 1. Gambar target batik merah transparan sebagai panduan
    if (GAME_STATE.targetStamps?.length > 0) {
        GAME_STATE.targetStamps.forEach((stamp) => {
            drawBatikMotif(
                stamp,
                CONFIG.colors.target || "#ef4444",
                0.35,
                motif
            );
        });
    }

    // 2. Gambar semua jejak cap batik yang sudah dibuat siswa
    if (GAME_STATE.stamps?.length > 0) {
        GAME_STATE.stamps.forEach((stamp) => {
            drawBatikMotif(
                stamp,
                stamp.color || CONFIG.colors.stamp || "#1e293b",
                1,
                motif
            );
        });
    }

    // 3. Gambar kursor motif batik aktif saat ini
    if (GAME_STATE.cursor) {
        drawBatikMotif(
            GAME_STATE.cursor,
            GAME_STATE.cursor.color || CONFIG.colors.cursor || "#16a34a",
            1,
            motif
        );
    }
}

function drawBatikMotif(stamp, color = "#1e293b", opacity = 1, motifType = "kawung") {
    const center = coordinateToCanvas(stamp);
    const angleRad = ((stamp.angle ?? 0) * Math.PI) / 180;
    const rawScale = stamp.scale ?? 1;
    const absScale = Math.abs(rawScale); // Selalu positif agar radius arc/ellipse tidak error
    const r = CONFIG.canvas.gridSize * 0.45 * absScale;

    context.save();
    context.translate(center.x, center.y);
    context.rotate(-angleRad); // Negatif agar rotasi positif berlawanan jarum jam (standar Kartesius)
    context.globalAlpha = opacity;
    context.strokeStyle = color;
    context.fillStyle = color;
    context.lineWidth = Math.max(1.5, 2 * Math.min(absScale, 1.5));

    // Jika skala negatif, balik arah motif 180° (atau cermin x & y) agar visual mencerminkan dilatasi negatif
    if (rawScale < 0) {
        context.scale(-1, -1);
    }

    switch (motifType) {
        case "diamond":
            // Motif Belah Ketupat Berlapis (Wajik)
            context.beginPath();
            context.moveTo(0, -r);
            context.lineTo(r, 0);
            context.lineTo(0, r);
            context.lineTo(-r, 0);
            context.closePath();
            context.stroke();

            context.beginPath();
            context.moveTo(0, -r * 0.55);
            context.lineTo(r * 0.55, 0);
            context.lineTo(0, r * 0.55);
            context.lineTo(-r * 0.55, 0);
            context.closePath();
            context.stroke();

            context.beginPath();
            context.arc(0, 0, r * 0.14, 0, Math.PI * 2);
            context.fill();
            break;

        case "star":
            // Motif Bintang 8 Sudut (Dua Persegi Bersilang 45°)
            for (let i = 0; i < 2; i++) {
                context.save();
                context.rotate((i * Math.PI) / 4);
                const s = r * 0.72;
                context.strokeRect(-s, -s, s * 2, s * 2);
                context.restore();
            }
            context.beginPath();
            context.arc(0, 0, r * 0.18, 0, Math.PI * 2);
            context.fill();
            break;

        case "ceplok":
            // Motif Ceplok (Bingkai Persegi + Lingkaran)
            context.strokeRect(-r * 0.85, -r * 0.85, r * 1.7, r * 1.7);
            context.beginPath();
            context.arc(0, 0, r * 0.6, 0, Math.PI * 2);
            context.stroke();
            context.beginPath();
            context.moveTo(-r * 0.85, 0);
            context.lineTo(r * 0.85, 0);
            context.moveTo(0, -r * 0.85);
            context.lineTo(0, r * 0.85);
            context.stroke();
            break;

        case "kawung":
        default:
            // Motif Kawung (4 Kelopak Simetris)
            for (let i = 0; i < 4; i++) {
                context.save();
                context.rotate((i * Math.PI) / 2);
                context.beginPath();
                context.ellipse(0, -r * 0.55, r * 0.35, r * 0.55, 0, 0, Math.PI * 2);
                context.stroke();
                context.restore();
            }
            context.beginPath();
            context.arc(0, 0, r * 0.15, 0, Math.PI * 2);
            context.fill();
            break;
    }

    context.restore();
}

function drawReflectionLine() {
    const level = GAME_STATE.currentLevel;

    if (!level || level.concept !== "reflection") {
        return;
    }

    const reflectionInfo = level.reflectionLine;
    if (!reflectionInfo) {
        return;
    }

    const axis = reflectionInfo.axis;
    const value = reflectionInfo.value ?? 0;

    if (axis === "origin") {
        const center = coordinateToCanvas({ x: 0, y: 0 });
        context.save();
        context.fillStyle = "#8b5cf6";
        context.beginPath();
        context.arc(center.x, center.y, 6, 0, Math.PI * 2);
        context.fill();
        context.font = "bold 14px Arial";
        context.fillText("(0, 0)", center.x + 8, center.y - 8);
        context.restore();
        return;
    }

    const supportedAxes = ["y=x", "y=-x", "x=a", "y=b"];
    if (!supportedAxes.includes(axis)) {
        return;
    }

    context.save();
    context.strokeStyle = "#8b5cf6";
    context.lineWidth = 3;
    context.setLineDash([10, 7]);
    context.beginPath();

    let start, end;
    const range = CONFIG.canvas.coordinateRange;

    if (axis === "y=x") {
        start = coordinateToCanvas({ x: -range, y: -range });
        end = coordinateToCanvas({ x: range, y: range });
    } else if (axis === "y=-x") {
        start = coordinateToCanvas({ x: -range, y: range });
        end = coordinateToCanvas({ x: range, y: -range });
    } else if (axis === "x=a") {
        start = coordinateToCanvas({ x: value, y: -range });
        end = coordinateToCanvas({ x: value, y: range });
    } else if (axis === "y=b") {
        start = coordinateToCanvas({ x: -range, y: value });
        end = coordinateToCanvas({ x: range, y: value });
    }

    context.moveTo(start.x, start.y);
    context.lineTo(end.x, end.y);
    context.stroke();

    drawReflectionLineLabel(axis, value);
    context.restore();
}

function drawReflectionLineLabel(axis, value = 0) {
    context.setLineDash([]);
    context.fillStyle = "#8b5cf6";
    context.font = "bold 14px Arial";

    if (axis === "y=x") {
        const position = coordinateToCanvas({ x: 7, y: 7 });
        context.fillText("y = x", position.x + 8, position.y - 8);
    } else if (axis === "y=-x") {
        const position = coordinateToCanvas({ x: 7, y: -7 });
        context.fillText("y = -x", position.x + 8, position.y + 18);
    } else if (axis === "x=a") {
        const position = coordinateToCanvas({ x: value, y: 8 });
        context.fillText(`x = ${value}`, position.x + 8, position.y);
    } else if (axis === "y=b") {
        const position = coordinateToCanvas({ x: 7, y: value });
        context.fillText(`y = ${value}`, position.x, position.y - 8);
    }
}

function clearCanvas() {
    context.clearRect(0, 0, canvas.width, canvas.height);
}

function coordinateToCanvas(point) {
    const gridSize = CONFIG.canvas.gridSize;
    return {
        x: canvas.width / 2 + point.x * gridSize,
        y: canvas.height / 2 - point.y * gridSize
    };
}

function drawCoordinateGrid() {
    const gridSize = CONFIG.canvas.gridSize;
    context.lineWidth = 1;
    context.strokeStyle = CONFIG.colors.grid;

    for (let x = canvas.width / 2; x <= canvas.width; x += gridSize) {
        drawGridLine(x, 0, x, canvas.height);
    }
    for (let x = canvas.width / 2; x >= 0; x -= gridSize) {
        drawGridLine(x, 0, x, canvas.height);
    }
    for (let y = canvas.height / 2; y <= canvas.height; y += gridSize) {
        drawGridLine(0, y, canvas.width, y);
    }
    for (let y = canvas.height / 2; y >= 0; y -= gridSize) {
        drawGridLine(0, y, canvas.width, y);
    }

    drawAxes();
    drawCoordinateLabels();
}

function drawGridLine(x1, y1, x2, y2) {
    context.beginPath();
    context.moveTo(x1, y1);
    context.lineTo(x2, y2);
    context.stroke();
}

function drawAxes() {
    context.strokeStyle = CONFIG.colors.axis;
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(0, canvas.height / 2);
    context.lineTo(canvas.width, canvas.height / 2);
    context.moveTo(canvas.width / 2, 0);
    context.lineTo(canvas.width / 2, canvas.height);
    context.stroke();
}

function drawCoordinateLabels() {
    const gridSize = CONFIG.canvas.gridSize;
    const range = CONFIG.canvas.coordinateRange;
    context.fillStyle = CONFIG.colors.axis;
    context.font = "12px Arial";

    for (let number = -range; number <= range; number++) {
        if (number === 0) {
            continue;
        }
        const x = canvas.width / 2 + number * gridSize;
        const y = canvas.height / 2 - number * gridSize;
        context.fillText(String(number), x - 4, canvas.height / 2 + 16);
        context.fillText(String(number), canvas.width / 2 + 7, y + 4);
    }
}