function getTransformationsFromWorkspace() {
    if (!workspace) {
        return [];
    }

    const topBlocks = workspace.getTopBlocks(true);

    if (topBlocks.length === 0) {
        return [];
    }

    if (topBlocks.length > 1) {
        throw new Error("Hubungkan semua blok menjadi satu urutan.");
    }

    const transformations = [];
    let currentBlock = topBlocks[0];

    while (currentBlock) {
        const transformation = convertBlockToTransformation(currentBlock);
        if (transformation) {
            transformations.push(transformation);
        }
        currentBlock = currentBlock.getNextBlock();
    }

    return transformations;
}

function convertBlockToTransformation(block) {
    switch (block.type) {
        case "move_x":
            return {
                type: "translation",
                dx: Number(block.getFieldValue("DX")),
                dy: 0
            };

        case "move_y":
            return {
                type: "translation",
                dx: 0,
                dy: Number(block.getFieldValue("DY"))
            };

        case "move_xy":
            return {
                type: "translation",
                dx: Number(block.getFieldValue("DX")),
                dy: Number(block.getFieldValue("DY"))
            };

        case "stamp_motif":
            return {
                type: "stamp_motif"
            };

        case "stamp_all_and_move":
            return {
                type: "stamp_all_and_move",
                dx: Number(block.getFieldValue("DX")),
                dy: Number(block.getFieldValue("DY"))
            };

        case "stamp_all_and_reflect":
            return {
                type: "stamp_all_and_reflect",
                axis: block.getFieldValue("AXIS"),
                value: Number(block.getFieldValue("VALUE"))
            };

        case "stamp_all_and_rotate":
            return {
                type: "stamp_all_and_rotate",
                angle: Number(block.getFieldValue("ANGLE")),
                direction: block.getFieldValue("DIRECTION"),
                center: {
                    x: Number(block.getFieldValue("CX")),
                    y: Number(block.getFieldValue("CY"))
                }
            };

        case "reflect_shape":
            return {
                type: "reflection",
                axis: block.getFieldValue("AXIS"),
                value: Number(block.getFieldValue("VALUE"))
            };

        case "rotate_shape":
            return {
                type: "rotation",
                angle: Number(block.getFieldValue("ANGLE")),
                direction: block.getFieldValue("DIRECTION"),
                center: {
                    x: Number(block.getFieldValue("CX")),
                    y: Number(block.getFieldValue("CY"))
                }
            };

        case "dilate_shape":
            return {
                type: "dilation",
                scale: Number(block.getFieldValue("SCALE")),
                center: {
                    x: Number(block.getFieldValue("CX")),
                    y: Number(block.getFieldValue("CY"))
                }
            };

        case "set_color":
            return {
                type: "set_color",
                color: block.getFieldValue("COLOR")
            };

        case "repeat_times": {
            const times = Number(block.getFieldValue("TIMES"));
            const innerSteps = [];
            let child = block.getInputTargetBlock("DO");

            while (child) {
                const innerTransform = convertBlockToTransformation(child);
                if (innerTransform) {
                    innerSteps.push(innerTransform);
                }
                child = child.getNextBlock();
            }

            return {
                type: "repeat",
                times: times,
                steps: innerSteps
            };
        }

        default:
            throw new Error(`Blok tidak dikenali: ${block.type}`);
    }
}

function roundValue(val) {
    return Math.round(val * 1000) / 1000;
}

function applyTransformToStamp(stamp, transformation) {
    const result = {
        x: stamp.x,
        y: stamp.y,
        angle: stamp.angle ?? 0,
        scale: stamp.scale ?? 1,
        color: stamp.color || CONFIG.colors.stamp || "#1e293b"
    };

    if (transformation.type === "translation") {
        result.x = roundValue(stamp.x + transformation.dx);
        result.y = roundValue(stamp.y + transformation.dy);
        return result;
    }

    if (transformation.type === "reflection") {
        const value = transformation.value ?? 0;
        switch (transformation.axis) {
            case "x":
                result.y = roundValue(-stamp.y);
                break;
            case "y":
                result.x = roundValue(-stamp.x);
                break;
            case "y=x":
                result.x = roundValue(stamp.y);
                result.y = roundValue(stamp.x);
                break;
            case "y=-x":
                result.x = roundValue(-stamp.y);
                result.y = roundValue(-stamp.x);
                break;
            case "origin":
                result.x = roundValue(-stamp.x);
                result.y = roundValue(-stamp.y);
                break;
            case "x=a":
                result.x = roundValue(2 * value - stamp.x);
                break;
            case "y=b":
                result.y = roundValue(2 * value - stamp.y);
                break;
        }
        return result;
    }

    if (transformation.type === "rotation") {
        const cx = transformation.center?.x ?? 0;
        const cy = transformation.center?.y ?? 0;
        let deg = transformation.angle;
        if (transformation.direction === "cw") {
            deg = -deg;
        }
        const rad = (deg * Math.PI) / 180;
        const cos = Math.cos(rad);
        const sin = Math.sin(rad);

        const tx = stamp.x - cx;
        const ty = stamp.y - cy;

        result.x = roundValue(tx * cos - ty * sin + cx);
        result.y = roundValue(tx * sin + ty * cos + cy);
        result.angle = ((result.angle + deg) % 360 + 360) % 360;
        return result;
    }

    if (transformation.type === "dilation") {
        const cx = transformation.center?.x ?? 0;
        const cy = transformation.center?.y ?? 0;
        const s = transformation.scale;

        result.x = roundValue(cx + s * (stamp.x - cx));
        result.y = roundValue(cy + s * (stamp.y - cy));
        result.scale = roundValue(result.scale * Math.abs(s));
        return result;
    }

    return result;
}

function addStampIfUnique(stamp) {
    const rounded = {
        x: roundValue(stamp.x),
        y: roundValue(stamp.y),
        angle: ((stamp.angle ?? 0) % 360 + 360) % 360,
        scale: roundValue(stamp.scale ?? 1),
        color: stamp.color || CONFIG.colors.stamp || "#1e293b"
    };

    const exists = GAME_STATE.stamps.some(
        (s) =>
            Math.abs(s.x - rounded.x) < 0.01 &&
            Math.abs(s.y - rounded.y) < 0.01 &&
            Math.abs((s.scale ?? 1) - rounded.scale) < 0.01
    );

    if (!exists) {
        GAME_STATE.stamps.push(rounded);
    }
}

async function animateCursor(startCursor, endCursor, duration = 300) {
    const startTime = performance.now();

    return new Promise((resolve) => {
        function frame(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);

            GAME_STATE.cursor = {
                x: startCursor.x + (endCursor.x - startCursor.x) * progress,
                y: startCursor.y + (endCursor.y - startCursor.y) * progress,
                angle: startCursor.angle + (endCursor.angle - startCursor.angle) * progress,
                scale: startCursor.scale + (endCursor.scale - startCursor.scale) * progress,
                color: endCursor.color
            };

            renderGame();

            if (progress < 1) {
                requestAnimationFrame(frame);
            } else {
                GAME_STATE.cursor = cloneStamp(endCursor);
                renderGame();
                resolve();
            }
        }
        requestAnimationFrame(frame);
    });
}

async function executeTransformationList(transformations) {
    for (const transformation of transformations) {
        if (transformation.type === "repeat") {
            for (let i = 0; i < transformation.times; i++) {
                await executeTransformationList(transformation.steps);
            }
            continue;
        }

        if (transformation.type === "set_color") {
            GAME_STATE.cursor.color = transformation.color;
            renderGame();
            await new Promise((resolve) => setTimeout(resolve, 150));
            continue;
        }

        if (transformation.type === "stamp_motif") {
            addStampIfUnique(GAME_STATE.cursor);
            renderGame();
            await new Promise((resolve) => setTimeout(resolve, 200));
            continue;
        }

        if (
            transformation.type === "stamp_all_and_move" ||
            transformation.type === "stamp_all_and_reflect" ||
            transformation.type === "stamp_all_and_rotate"
        ) {
            const mappedType =
                transformation.type === "stamp_all_and_move"
                    ? "translation"
                    : transformation.type === "stamp_all_and_reflect"
                    ? "reflection"
                    : "rotation";

            const transformData = {
                ...transformation,
                type: mappedType
            };

            const existingStamps = GAME_STATE.stamps.map(cloneStamp);
            existingStamps.forEach((s) => {
                const newStamp = applyTransformToStamp(s, transformData);
                addStampIfUnique(newStamp);
            });

            const startCursor = cloneStamp(GAME_STATE.cursor);
            const endCursor = applyTransformToStamp(startCursor, transformData);
            await animateCursor(startCursor, endCursor);
            continue;
        }

        const startCursor = cloneStamp(GAME_STATE.cursor);
        const endCursor = applyTransformToStamp(startCursor, transformation);
        await animateCursor(startCursor, endCursor);
    }
}

function validateBatikStamps(actualStamps, targetStamps) {
    if (!targetStamps || targetStamps.length === 0) {
        return actualStamps.length > 0;
    }

    if (actualStamps.length !== targetStamps.length) {
        return false;
    }

    return targetStamps.every((target) =>
        actualStamps.some(
            (actual) =>
                Math.abs(actual.x - target.x) < 0.05 &&
                Math.abs(actual.y - target.y) < 0.05 &&
                Math.abs((actual.scale ?? 1) - (target.scale ?? 1)) < 0.05
        )
    );
}

async function runGame() {
    const messageElement = document.getElementById("message");
    const runButton = document.getElementById("run-button");
    const resetButton = document.getElementById("reset-button");

    if (GAME_STATE.isRunning) {
        return;
    }

    try {
        messageElement.textContent = "";

        const transformations = getTransformationsFromWorkspace();

        if (transformations.length === 0) {
            messageElement.textContent = "Susun blok terlebih dahulu.";
            return;
        }
        const nextLevelButton = document.getElementById("next-level-button");
        if (nextLevelButton) {
            nextLevelButton.classList.add("hidden");
        }
        GAME_STATE.isRunning = true;
        runButton.disabled = true;
        resetButton.disabled = true;

        // Reset posisi kursor & jejak batik ke kondisi awal level
        GAME_STATE.stamps = [];
        GAME_STATE.cursor = cloneStamp(GAME_STATE.currentLevel.startCursor);
        renderGame();

        await executeTransformationList(transformations);

        const isCorrect = validateBatikStamps(
            GAME_STATE.stamps,
            GAME_STATE.targetStamps
        );

        if (isCorrect) {
            markLevelCompleted(GAME_STATE.currentLevelIndex);
            messageElement.textContent = "Benar! Pola batik berhasil dibuat dengan tepat. ✅";

            if (nextLevelButton) {
                const nextIndex = GAME_STATE.currentLevelIndex + 1;
                const isSameTopic =
                    Math.floor(GAME_STATE.currentLevelIndex / 5) ===
                    Math.floor(nextIndex / 5);

                nextLevelButton.textContent =
                    isSameTopic && LEVELS[nextIndex]
                        ? "Level Berikutnya →"
                        : "Kembali ke Daftar Level";
                nextLevelButton.classList.remove("hidden");
            }
        } else {
            messageElement.textContent = "Pola batik belum sesuai dengan bayangan merah target.";
        }
    } catch (error) {
        console.error(error);
        messageElement.textContent = error.message;
    } finally {
        GAME_STATE.isRunning = false;
        runButton.disabled = false;
        resetButton.disabled = false;
    }
}

function resetGame() {
    if (GAME_STATE.isRunning) {
        return;
    }

    loadLevel(GAME_STATE.currentLevelIndex);
}