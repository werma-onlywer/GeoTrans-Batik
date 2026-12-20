function animateCursor(
    startCursor,
    endCursor,
    duration = CONFIG.animation?.duration || 350
) {
    return new Promise((resolve) => {
        const startTime = performance.now();

        function animationFrame(currentTime) {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / duration, 1);
            const easedProgress = easeInOutCubic(progress);

            GAME_STATE.cursor = {
                x: startCursor.x + (endCursor.x - startCursor.x) * easedProgress,
                y: startCursor.y + (endCursor.y - startCursor.y) * easedProgress,
                angle: startCursor.angle + (endCursor.angle - startCursor.angle) * easedProgress,
                scale: startCursor.scale + (endCursor.scale - startCursor.scale) * easedProgress,
                color: endCursor.color
            };

            renderGame();

            if (progress < 1) {
                requestAnimationFrame(animationFrame);
                return;
            }

            GAME_STATE.cursor = cloneStamp(endCursor);
            renderGame();
            resolve();
        }

        requestAnimationFrame(animationFrame);
    });
}

function easeInOutCubic(progress) {
    if (progress < 0.5) {
        return 4 * progress * progress * progress;
    }
    return 1 - Math.pow(-2 * progress + 2, 3) / 2;
}