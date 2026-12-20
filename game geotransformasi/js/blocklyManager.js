let workspace = null;

function initializeBlockly(allowedBlocks = []) {
    const blocklyDiv =
        document.getElementById("blocklyDiv");

    workspace = Blockly.inject(blocklyDiv, {
        toolbox: createToolbox(allowedBlocks),

        trashcan: true,

        scrollbars: true,

        zoom: {
            controls: true,
            wheel: true,
            startScale: 0.9,
            maxScale: 1.4,
            minScale: 0.6,
            scaleSpeed: 1.1
        },

        move: {
            scrollbars: true,
            drag: true,
            wheel: true
        }
    });
}

function updateBlocklyToolbox(allowedBlocks = []) {
    if (!workspace) {
        return;
    }

    workspace.updateToolbox(
        createToolbox(allowedBlocks)
    );
}

function clearBlocklyWorkspace() {
    if (!workspace) {
        return;
    }

    workspace.clear();
}